const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// MTR stations and connections (simplified for MVP)
const mtrData = {
  stations: {
    'Central': { lines: ['Island', 'Tsuen Wan'], zone: 'HK Island' },
    'Admiralty': { lines: ['Island', 'Tsuen Wan', 'South Island'], zone: 'HK Island' },
    'Tsim Sha Tsui': { lines: ['Tsuen Wan'], zone: 'Kowloon' },
    'Mong Kok': { lines: ['Tsuen Wan', 'Kwun Tong'], zone: 'Kowloon' },
    'Causeway Bay': { lines: ['Island'], zone: 'HK Island' },
    'Airport': { lines: ['Airport Express', 'Tung Chung'], zone: 'Airport' }
  },
  alternatives: {
    'Island': ['Tsuen Wan', 'Bus', 'Taxi'],
    'Tsuen Wan': ['Island', 'Kwun Tong', 'Bus'],
    'Kwun Tong': ['Tsuen Wan', 'Bus']
  }
};

// Simple route suggestion logic
function suggestAlternatives(origin, destination, disruptedLine) {
  const originStation = mtrData.stations[origin];
  const destStation = mtrData.stations[destination];
  
  if (!originStation || !destStation) {
    return "Station not found. Please check station names.";
  }

  const alternatives = [];
  
  // Find alternative MTR routes
  const availableLines = originStation.lines.filter(line => line !== disruptedLine);
  const destLines = destStation.lines.filter(line => line !== disruptedLine);
  
  const commonLines = availableLines.filter(line => destLines.includes(line));
  
  if (commonLines.length > 0) {
    alternatives.push(`Take ${commonLines[0]} Line directly (Est: 15-25 mins)`);
  } else {
    alternatives.push(`Take ${availableLines[0]} to interchange station, then ${destLines[0]} Line (Est: 25-35 mins)`);
  }
  
  // Add bus/taxi options
  alternatives.push("Bus route available (Est: 30-45 mins)");
  alternatives.push("Taxi (Est: 20-40 mins, higher cost)");
  
  return alternatives;
}

app.post('/api/route', (req, res) => {
  const { origin, destination, disruptedLine, query } = req.body;
  
  // Simple query parsing for MVP
  let parsedOrigin = origin;
  let parsedDestination = destination;
  let parsedDisruption = disruptedLine;
  
  if (query) {
    // Basic parsing of natural language queries
    const words = query.toLowerCase().split(' ');
    const stations = Object.keys(mtrData.stations);
    
    stations.forEach(station => {
      if (query.toLowerCase().includes(station.toLowerCase())) {
        if (!parsedOrigin) parsedOrigin = station;
        else if (!parsedDestination && station !== parsedOrigin) parsedDestination = station;
      }
    });
    
    if (query.includes('island line') || query.includes('island')) parsedDisruption = 'Island';
    if (query.includes('tsuen wan') || query.includes('twl')) parsedDisruption = 'Tsuen Wan';
  }
  
  const suggestions = suggestAlternatives(parsedOrigin, parsedDestination, parsedDisruption);
  
  res.json({
    origin: parsedOrigin,
    destination: parsedDestination,
    disruptedLine: parsedDisruption,
    alternatives: suggestions,
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`MTR Helper running on http://localhost:${PORT}`);
});
