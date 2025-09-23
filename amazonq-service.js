const { BedrockRuntimeClient, InvokeModelCommand } = require('@aws-sdk/client-bedrock-runtime');

class AmazonQService {
  constructor() {
    this.client = new BedrockRuntimeClient({
      region: process.env.AWS_REGION || 'us-east-1',
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
      }
    });
    this.modelId = process.env.BEDROCK_MODEL_ID || 'anthropic.claude-3-sonnet-20240229-v1:0';
  }

  async getRouteAlternatives(origin, destination, disruptedLine) {
    const systemPrompt = `You are an expert Hong Kong MTR transit assistant. You have complete knowledge of the MTR network including:

MTR Lines and Stations:
- Island Line: Sheung Wan, Central, Admiralty, Wan Chai, Causeway Bay, Tin Hau, Fortress Hill, North Point, Quarry Bay, Tai Koo, Sai Wan Ho, Shau Kei Wan, Heng Fa Chuen, Chai Wan
- Tsuen Wan Line: Central, Admiralty, Tsim Sha Tsui, Jordan, Yau Ma Tei, Mong Kok, Prince Edward, Sham Shui Po, Cheung Sha Wan, Lai Chi Kok, Mei Foo, Lai King, Kwai Fong, Kwai Hing, Tai Wo Hau, Tsuen Wan
- Kwun Tong Line: Yau Ma Tei, Mong Kok, Prince Edward, Shek Kip Mei, Kowloon Tong, Lok Fu, Wong Tai Sin, Diamond Hill, Choi Hung, Kowloon Bay, Ngau Tau Kok, Kwun Tong, Lam Tin, Yau Tong, Tiu Keng Leng
- Tung Chung Line: Hong Kong, Kowloon, Olympic, Nam Cheong, Lai King, Tsing Yi, Sunny Bay, Tung Chung
- Airport Express: Hong Kong, Kowloon, Tsing Yi, Airport
- East Rail Line: Hung Hom, Mong Kok East, Kowloon Tong, Tai Wai, Sha Tin, Fo Tan, University, Tai Po Market, Tai Wo, Fanling, Sheung Shui, Lo Wu, Lok Ma Chau

Interchange stations: Central, Admiralty, Tsim Sha Tsui, Mong Kok, Prince Edward, Kowloon Tong, Lai King, Nam Cheong, Sunny Bay

Provide practical alternative routes with estimated travel times. Consider bus routes and taxi as backup options.`;

    const userPrompt = `The ${disruptedLine} Line is currently disrupted. I need to travel from ${origin} to ${destination}. 

Please provide:
1. Best alternative MTR route (with interchanges if needed)
2. Estimated travel time
3. Bus alternative if available
4. Taxi option with estimated time and cost range

Format as a clear, concise response.`;

    try {
      const command = new InvokeModelCommand({
        modelId: this.modelId,
        body: JSON.stringify({
          anthropic_version: "bedrock-2023-05-31",
          max_tokens: 500,
          system: systemPrompt,
          messages: [
            {
              role: "user",
              content: userPrompt
            }
          ]
        }),
        contentType: "application/json",
        accept: "application/json"
      });

      const response = await this.client.send(command);
      const responseBody = JSON.parse(new TextDecoder().decode(response.body));
      
      return responseBody.content[0].text;
    } catch (error) {
      console.error('Amazon Q API Error:', error);
      return this.getFallbackResponse(origin, destination, disruptedLine);
    }
  }

  getFallbackResponse(origin, destination, disruptedLine) {
    return `Service temporarily unavailable. Basic suggestion: Take alternative MTR lines or bus from ${origin} to ${destination}. Avoid ${disruptedLine} Line. Estimated time: 25-40 minutes.`;
  }
}

module.exports = AmazonQService;
