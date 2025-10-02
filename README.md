# FAQ Page - React Application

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
## 🎨 Customization

### Adding New FAQs

Edit `src/data/faqData.ts` to add or modify FAQ items:

```typescript
{
  id: 11,
  question: "Your question here?",
  answer: "Your detailed answer here.",
  category: "Category Name"
}
```

### Changing Theme Colors

Modify `src/theme.ts` to customize the color scheme:

```typescript
palette: {
  primary: {
    main: '#2563eb', // Change this to your brand color
  },
  // ... other colors
}
```

## 📦 Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` folder.

## 🛠️ Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Material-UI (MUI)** - Component library
- **Emotion** - CSS-in-JS styling

## 📝 License

This project is open source and available under the MIT License.
