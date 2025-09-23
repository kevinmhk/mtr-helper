const express = require('express');
const path = require('path');
const AmazonQService = require('./amazonq-service');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const amazonQ = new AmazonQService();

app.use(express.json());
app.use(express.static('public'));

app.post('/api/route', async (req, res) => {
  const { origin, destination, disruptedLine, query } = req.body;
  
  // Simple query parsing for MVP
  let parsedOrigin = origin;
  let parsedDestination = destination;
  let parsedDisruption = disruptedLine;
  
  if (query) {
    // Basic parsing of natural language queries
    const words = query.toLowerCase().split(' ');
    const stations = ['Central', 'Admiralty', 'Tsim Sha Tsui', 'Mong Kok', 'Causeway Bay', 'Airport'];
    
    stations.forEach(station => {
      if (query.toLowerCase().includes(station.toLowerCase())) {
        if (!parsedOrigin) parsedOrigin = station;
        else if (!parsedDestination && station !== parsedOrigin) parsedDestination = station;
      }
    });
    
    if (query.includes('island line') || query.includes('island')) parsedDisruption = 'Island';
    if (query.includes('tsuen wan') || query.includes('twl')) parsedDisruption = 'Tsuen Wan';
    if (query.includes('kwun tong') || query.includes('ktl')) parsedDisruption = 'Kwun Tong';
  }
  
  if (!parsedOrigin || !parsedDestination) {
    return res.status(400).json({
      error: 'Please specify both origin and destination stations'
    });
  }

  try {
    // Use Amazon Q for intelligent route suggestions
    const suggestions = await amazonQ.getRouteAlternatives(parsedOrigin, parsedDestination, parsedDisruption);
    
    res.json({
      origin: parsedOrigin,
      destination: parsedDestination,
      disruptedLine: parsedDisruption,
      alternatives: suggestions,
      timestamp: new Date().toISOString(),
      powered_by: 'Amazon Q'
    });
  } catch (error) {
    console.error('Route API Error:', error);
    res.status(500).json({
      error: 'Unable to get route suggestions. Please try again.',
      origin: parsedOrigin,
      destination: parsedDestination
    });
  }
});

app.listen(PORT, () => {
  console.log(`MTR Helper running on http://localhost:${PORT}`);
});
