# Bedrock Bank - Environment Configuration

# Application Settings
REACT_APP_NAME=Bedrock Bank
REACT_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=development

# API Configuration (for future backend integration)
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_API_TIMEOUT=30000

# Authentication Settings
REACT_APP_JWT_SECRET=bedrock-bank-secret-key-2025
REACT_APP_SESSION_TIMEOUT=30

# Feature Flags
REACT_APP_ENABLE_MOCK_API=true
REACT_APP_ENABLE_DEBUG_MODE=false

# Bank Configuration
REACT_APP_BANK_NAME=Bedrock Bank
REACT_APP_BANK_CODE=BEDROCK
REACT_APP_BANK_IFSC_PREFIX=BEDR

# Transaction Limits (in USD)
REACT_APP_MIN_TRANSFER_AMOUNT=1
REACT_APP_MAX_TRANSFER_AMOUNT=50000
REACT_APP_DAILY_TRANSFER_LIMIT=100000

# Account Settings
REACT_APP_MIN_ACCOUNT_BALANCE=100
REACT_APP_SAVINGS_INTEREST_RATE=4.5

# Security Settings
REACT_APP_MAX_LOGIN_ATTEMPTS=5
REACT_APP_PASSWORD_MIN_LENGTH=8

# Email Domain
REACT_APP_EMAIL_DOMAIN=bedrockbank.com

# External Services (for future integration)
# REACT_APP_SMS_API_KEY=your_sms_api_key
# REACT_APP_EMAIL_API_KEY=your_email_api_key
# REACT_APP_KYC_VERIFICATION_URL=https://api.kycprovider.com

# Analytics (optional)
# REACT_APP_GOOGLE_ANALYTICS_ID=UA-XXXXXXXXX-X
# REACT_APP_SENTRY_DSN=your_sentry_dsn

# Notes:
# - Copy this file to .env for local development
# - Never commit .env files with real credentials to version control
# - Use .env.local for local overrides
# - Use .env.production for production environment
