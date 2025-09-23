# Amazon Q Integration Setup

## Prerequisites
1. AWS Account with Bedrock access
2. IAM user with Bedrock permissions

## Setup Steps

### 1. AWS Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your AWS credentials
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
AWS_REGION=us-east-1
BEDROCK_MODEL_ID=anthropic.claude-3-sonnet-20240229-v1:0
```

### 2. IAM Permissions Required
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "bedrock:InvokeModel"
            ],
            "Resource": "arn:aws:bedrock:*::foundation-model/anthropic.claude-3-sonnet-20240229-v1:0"
        }
    ]
}
```

### 3. Install and Run
```bash
npm install
npm run dev
```

### 4. Test Amazon Q Integration
- Open http://localhost:3000
- Try: "Central to Tsim Sha Tsui, Island Line is down"
- Should get AI-powered route suggestions

## Troubleshooting
- Check AWS credentials are correct
- Ensure Bedrock is available in your region
- Verify IAM permissions for Bedrock access
