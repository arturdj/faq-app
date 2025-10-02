# FAQ Management System

A comprehensive FAQ management system with Google OAuth authentication and GitHub integration for content management through pull requests.

## Features

- **Public FAQ Interface**: Clean, searchable FAQ display with category filtering
- **Google OAuth Authentication**: Secure admin login using Google accounts
- **GitHub Integration**: Manage FAQ content through GitHub repository and pull requests
- **Admin Dashboard**: Full CRUD operations for FAQ management
- **Responsive Design**: Modern Material-UI interface that works on all devices
- **Real-time Updates**: Load FAQ content from GitHub repository
- **Version Control**: All changes tracked through GitHub pull requests

## Architecture

- **Frontend**: React + TypeScript + Material-UI
- **Authentication**: Google OAuth 2.0
- **Content Management**: GitHub API for file management
- **Data Storage**: JSON file in GitHub repository
- **Deployment**: Static hosting compatible (Netlify, Vercel, etc.)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd faq-app
npm install
```

### 2. Environment Configuration

Copy the example environment file and configure your settings:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Google OAuth Configuration
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here

# GitHub Configuration for FAQ Management
VITE_GITHUB_TOKEN=your_github_personal_access_token
VITE_GITHUB_OWNER=your_github_username_or_org
VITE_GITHUB_REPO=your_faq_repository_name
VITE_GITHUB_BRANCH=main
VITE_GITHUB_FILE_PATH=faq-data.json

# Admin Configuration (comma-separated list of admin emails)
VITE_ADMIN_EMAILS=admin1@example.com,admin2@example.com
```

### 3. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Google+ API
4. Create OAuth 2.0 credentials
5. Add your domain to authorized origins
6. Copy the Client ID to your `.env` file

### 4. GitHub Setup

1. Create a GitHub Personal Access Token with `repo` permissions
2. Create a repository for your FAQ data
3. Add the token and repository details to your `.env` file

### 5. FAQ Data Structure

Create a `faq-data.json` file in your GitHub repository with this structure:

```json
{
  "faqs": [
    {
      "id": 1,
      "question": "What is this FAQ system?",
      "answer": "This is a modern FAQ management system with admin capabilities.",
      "category": "General",
      "tags": ["system", "overview"],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "categories": ["General", "Technical", "Support"],
  "lastUpdated": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

### 6. Run the Application

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage

### Public Interface

- Visit the main page to view FAQs
- Use the search bar to find specific questions
- Filter by categories using the category chips
- Click on questions to expand answers

### Admin Interface

1. Click the "Admin" button in the top navigation
2. Sign in with your Google account (must be in admin emails list)
3. Use the admin dashboard to:
   - Add new FAQ items
   - Edit existing questions and answers
   - Delete outdated content
   - Organize by categories and tags
   - Create pull requests with changes

### Content Management Workflow

1. Admin makes changes in the dashboard
2. Click "Create PR" to generate a pull request
3. Review changes in GitHub
4. Merge the pull request to update live content
5. FAQ system automatically loads new content

## Project Structure

```
src/
├── components/          # React components
│   ├── FAQ.tsx         # Public FAQ interface
│   ├── Login.tsx       # Google OAuth login
│   ├── AdminDashboard.tsx  # Admin interface
│   ├── FAQEditor.tsx   # FAQ editing form
│   ├── FAQList.tsx     # Admin FAQ list
│   └── ProtectedRoute.tsx  # Route protection
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication state
├── services/           # External services
│   └── githubService.ts # GitHub API integration
├── types/              # TypeScript definitions
│   └── faq.ts         # FAQ data types
├── data/              # Static data
│   └── faqData.ts     # Fallback FAQ data
└── theme.ts           # Material-UI theme
```

## Security Considerations

- Admin access is restricted to specified email addresses
- GitHub token should have minimal required permissions
- All changes go through pull request workflow
- Authentication tokens are stored securely in localStorage

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
