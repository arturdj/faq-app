# Deployment Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Environment Variables Required

### Google OAuth Setup
- `VITE_GOOGLE_CLIENT_ID`: Your Google OAuth client ID
- `VITE_ADMIN_EMAILS`: Comma-separated list of admin email addresses

### GitHub Integration Setup
- `VITE_GITHUB_TOKEN`: GitHub personal access token with repo permissions
- `VITE_GITHUB_OWNER`: GitHub username or organization
- `VITE_GITHUB_REPO`: Repository name for FAQ data
- `VITE_GITHUB_BRANCH`: Branch name (usually 'main')
- `VITE_GITHUB_FILE_PATH`: Path to JSON file (e.g., 'faq-data.json')

## Deployment Platforms

### Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables in site settings

### Vercel
1. Import project from GitHub
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variables in project settings

### GitHub Pages
1. Enable GitHub Actions
2. Use the provided workflow file
3. Set environment variables as repository secrets

## Security Notes

- Never commit `.env` file to version control
- Use environment variables for all sensitive data
- GitHub token should have minimal required permissions
- Admin emails should be carefully managed

## Testing Checklist

- [ ] Public FAQ page loads correctly
- [ ] Search functionality works
- [ ] Category filtering works
- [ ] Admin login redirects to Google OAuth
- [ ] Admin dashboard loads for authorized users
- [ ] FAQ CRUD operations work
- [ ] Pull request creation works
- [ ] GitHub integration functions properly

## Troubleshooting

### Common Issues

1. **OAuth not working:**
   - Check Google Cloud Console configuration
   - Verify authorized origins include your domain
   - Ensure client ID is correct

2. **GitHub integration failing:**
   - Verify token permissions
   - Check repository exists and is accessible
   - Ensure file path is correct

3. **Admin access denied:**
   - Verify email is in VITE_ADMIN_EMAILS
   - Check email format matches exactly
   - Ensure OAuth returns correct email

4. **Build errors:**
   - Run `npm install` to ensure dependencies
   - Check TypeScript errors
   - Verify all environment variables are set
