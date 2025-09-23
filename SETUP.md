# Amazon Q Integration Setup

## Prerequisites
1. AWS Account with Bedrock access
2. IAM user with Bedrock permissions

## Setup Steps

### 1. Create AWS IAM User and Get Access Keys

#### Step 1: Create IAM User
1. Go to AWS Console → IAM → Users
2. Click "Create user"
3. Enter username (e.g., "mtr-helper-user")
4. Select "Programmatic access" 
5. Click "Next"

#### Step 2: Set IAM Permissions
1. Choose "Attach policies directly"
2. Click "Create policy"
3. Switch to JSON tab
4. Paste this policy:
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
5. Name it "BedrockInvokePolicy"
6. Create policy
7. Go back and attach this policy to your user

#### Step 3: Get Access Keys
1. After user is created, go to "Security credentials" tab
2. Click "Create access key"
3. Choose "Application running outside AWS"
4. Copy the **Access Key ID** and **Secret Access Key**
5. **Important**: The secret key is only shown once - save it immediately

### 2. Configure Environment Variables
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your AWS credentials
AWS_ACCESS_KEY_ID=AKIA...your_key_here
AWS_SECRET_ACCESS_KEY=abc123...your_secret_here
AWS_REGION=us-east-1
BEDROCK_MODEL_ID=anthropic.claude-3-sonnet-20240229-v1:0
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

## Security Notes
- **Never share these keys publicly**
- **Never commit .env file to git** (it's in .gitignore)
- These keys give access to your AWS account, so keep them secure
- The IAM policy ensures your app can only call Bedrock and nothing else

## Troubleshooting
- Check AWS credentials are correct
- Ensure Bedrock is available in your region (us-east-1 recommended)
- Verify IAM permissions for Bedrock access
- Check if Claude model is available in your AWS account
