# MTR Disruption Helper

AI-powered assistant for Hong Kong MTR commuters using Amazon Nova Lite.

## Problem
When MTR lines are disrupted, commuters struggle to find alternative routes quickly.

## Solution
AI chatbot powered by Amazon Nova Lite that provides real-time alternative route suggestions during MTR disruptions.

## Features
- Input: Origin, Destination, Disrupted Line
- Output: Alternative routes with estimated time
- Simple chat interface
- Powered by Amazon Nova Lite model via AWS Bedrock

## Quick Start
```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your AWS credentials

# Run development server
npm run dev
```

## Configuration
Set these environment variables in your `.env` file:
```
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
BEDROCK_MODEL_ID=amazon.nova-lite-v1:0
```

## Example Queries
- "Central to Tsim Sha Tsui, Island Line is down"
- "Admiralty to Mong Kok, what's the fastest route?"
- "Causeway Bay to Airport, avoid Tsuen Wan Line"

## Recent Updates
- ✅ Integrated Amazon Nova Lite model
- ✅ Fixed API compatibility issues
- ✅ Updated request/response format for Nova models
