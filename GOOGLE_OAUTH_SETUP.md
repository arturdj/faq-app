# Google OAuth Setup Guide

## Prerequisites
- Google account
- Access to Google Cloud Console

## Step-by-Step Setup

### 1. Google Cloud Console Configuration

1. **Create/Select Project**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Note your project ID

2. **Enable Required APIs**
   - Navigate to "APIs & Services" → "Library"
   - Search and enable:
     - Google+ API (for user profile information)
     - Or Google Identity API (newer alternative)

3. **Create OAuth 2.0 Credentials**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth 2.0 Client IDs"
   - Select "Web application"
   - Configure the following:

   **Authorized JavaScript origins:**
   ```
   http://localhost:5173  (for development)
   https://yourdomain.com (for production)
   ```

   **Authorized redirect URIs:**
   ```
   http://localhost:5173  (for development)
   https://yourdomain.com (for production)
   ```

4. **Copy Client ID**
   - After creating, copy the Client ID (ends with `.apps.googleusercontent.com`)

### 2. Environment Configuration

Update your `.env` file with the actual values:

```env
# Replace with your actual Google Client ID
VITE_GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com

# Add your admin email addresses (comma-separated)
VITE_ADMIN_EMAILS=admin@yourdomain.com,another-admin@gmail.com
```

### 3. Testing the Setup

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Test login flow:**
   - Navigate to your app
   - Click "Sign in with Google"
   - Verify the Google OAuth popup appears
   - Complete the sign-in process
   - Check that user information is displayed correctly

### 4. Security Considerations

- **Never commit your actual Client ID to public repositories**
- **Use environment variables for all sensitive configuration**
- **Regularly review and rotate credentials**
- **Limit authorized domains to only necessary ones**

### 5. Production Deployment

When deploying to production:

1. **Update authorized domains** in Google Cloud Console
2. **Set production environment variables**
3. **Ensure HTTPS is enabled** (required for OAuth in production)

## Troubleshooting

### Common Issues:

1. **"redirect_uri_mismatch" error**
   - Ensure your domain is added to authorized origins in Google Cloud Console
   - Check that the redirect URI exactly matches what's configured

2. **"invalid_client" error**
   - Verify the Client ID is correct in your `.env` file
   - Ensure the Google+ API is enabled

3. **Login popup blocked**
   - Check browser popup blocker settings
   - Ensure the app is served over HTTPS in production

4. **User not recognized as admin**
   - Verify the email address is correctly listed in `VITE_ADMIN_EMAILS`
   - Check for typos or extra spaces in email addresses

## Current Implementation Features

Your FAQ app includes:
- ✅ Google OAuth integration with token-based authentication
- ✅ User profile information retrieval (name, email, avatar)
- ✅ Admin role checking based on email addresses
- ✅ Persistent login state using localStorage
- ✅ Proper error handling and loading states
- ✅ Clean logout functionality

## Next Steps

After setting up Google OAuth:
1. Configure GitHub integration for FAQ data management
2. Test the complete admin workflow
3. Deploy to production with proper domain configuration
