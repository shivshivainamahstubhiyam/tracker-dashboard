# Tracker Dashboard

A unified dashboard for tracking YouTube channels, News articles, and LinkedIn accounts - all in one place.

## 🚀 Features

- **YouTube Tracker**: Monitor your favorite YouTube channels and their latest videos
- **News Tracker**: Stay updated with keyword-based news monitoring
- **LinkedIn Tracker**: Track LinkedIn profiles and company pages
- **AI Chatbot**: Built-in assistant to help you navigate and find insights
- **Real-time Updates**: Powered by Supabase for live data sync
- **Demo Mode**: Works immediately with mock data

## 🛠️ Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase
- **Automation**: n8n workflows
- **Testing**: Vitest
- **Deployment**: GitHub Pages / Lovable.dev

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/shivshivainamahstubhiyam/tracker-dashboard.git

# Navigate to project
cd tracker-dashboard

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your Supabase credentials

# Run development server
npm run dev
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

## 📚 Documentation

- [GitHub Deployment Guide](./GITHUB_DEPLOY.md)
- [Lovable Deployment Guide](./LOVABLE_DEPLOY.md)
- [Testing Documentation](./TESTING.md)

## 🗄️ Database Setup

1. Create a Supabase account at https://supabase.com
2. Run the SQL schema from `supabase_schema_unified.sql`
3. Add your credentials to `.env`

## 🤖 n8n Workflows

Import the workflow files into your n8n instance:
- `workflow_youtube.json` - YouTube channel monitoring
- `workflow_news.json` - News article tracking
- `workflow_auto_test.json` - Automated health monitoring

## 🌐 Live Demo

Visit the live demo: [https://shivshivainamahstubhiyam.github.io/tracker-dashboard/](https://sync-dev-joy.lovable.app/)

## 📝 License

MIT License - feel free to use this project for your own purposes!

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📧 Contact

For questions or support, please open an issue on GitHub.
