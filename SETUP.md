# Amazon Nova Lite Integration Setup

## Prerequisites
1. AWS Account with Bedrock access
2. IAM user with Bedrock permissions
3. Model access to Amazon Nova Lite

## Setup Steps

### 1. Request Model Access in Amazon Bedrock
1. Go to AWS Console → Amazon Bedrock → Model access
2. Click "Request model access"
3. Find "Amazon Nova Lite" in the list
4. Click "Request access" for Amazon Nova Lite
5. Wait for approval (usually instant for Nova models)
6. Verify status shows "Access granted"

### 2. Create AWS IAM User and Get Access Keys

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
            "Resource": "arn:aws:bedrock:*::foundation-model/amazon.nova-lite-v1:0"
        }
    ]
}
```
5. Name it "BedrockNovaInvokePolicy"
6. Create policy
7. Go back and attach this policy to your user

#### Step 3: Get Access Keys
1. After user is created, go to "Security credentials" tab
2. Click "Create access key"
3. Choose "Application running outside AWS"
4. Copy the **Access Key ID** and **Secret Access Key**
5. **Important**: The secret key is only shown once - save it immediately

### 3. Configure Environment Variables
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your AWS credentials
AWS_ACCESS_KEY_ID=AKIA...your_key_here
AWS_SECRET_ACCESS_KEY=abc123...your_secret_here
AWS_REGION=us-east-1
BEDROCK_MODEL_ID=amazon.nova-lite-v1:0
```

### 4. Install and Run
```bash
npm install
npm run dev
```

### 5. Test Amazon Nova Lite Integration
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
- **Check if Amazon Nova Lite model access is granted in Bedrock console**
- Verify model ID is correct: `amazon.nova-lite-v1:0`
