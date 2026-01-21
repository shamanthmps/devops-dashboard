# DevOps Analytics Dashboard

A production-ready DevOps Analytics Dashboard providing real-time CI/CD insights, pull request workflow tracking, repository health monitoring, and live activity feeds for engineering leadership.

## 🚀 Features

- **Real-time KPI Tracking** - Monitor active PRs, CI/CD success rates, review times, and deployment frequency
- **Pull Request Workflow Board** - Kanban-style PR management with priority indicators
- **Live Activity Feed** - Real-time updates on deployments, merges, and pipeline status
- **Repository Health Monitoring** - Track code quality, test coverage, security scores, and performance
- **Analytics Dashboard** - Deep-dive charts and trend analysis with Recharts
- **Pipeline Management** - Monitor CI/CD pipeline status with expandable stage details
- **Team Performance** - Team metrics and contribution leaderboards

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and bundling
- **Tailwind CSS** for styling (dark theme with vibrant accents)
- **Zustand** for state management
- **React Router** for navigation
- **Recharts** for data visualization
- **Lucide Icons** for UI icons

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **Modular service-based architecture**
- Mock data structured for real API integration

## 📁 Project Structure

```
devops-dashboard/
├── src/                       # Frontend source
│   ├── components/
│   │   ├── dashboard/         # Dashboard widgets (KPIs, PR Board, Feed)
│   │   └── layout/            # Sidebar, TopBar, Layout
│   ├── pages/                 # Route pages
│   ├── services/              # API client
│   ├── store/                 # Zustand store
│   ├── types/                 # TypeScript interfaces
│   └── utils/                 # Utility functions
├── server/                    # Backend source
│   └── src/
│       ├── routes/            # API route handlers
│       └── mock-data/         # Mock data files
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd devops-dashboard
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

### Running the Application

**Start the backend server:**
```bash
cd server
npm run dev
```
The API will be available at `http://localhost:3001`

**Start the frontend (in a new terminal):**
```bash
npm run dev
```
The app will be available at `http://localhost:5173`

## 🔌 API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/dashboard/kpis` | KPI metrics for dashboard cards |
| `GET /api/dashboard/pull-requests` | Pull requests by status |
| `GET /api/dashboard/activities` | Live activity feed |
| `GET /api/repositories` | Repository health metrics |
| `GET /api/pipelines` | CI/CD pipeline data |
| `GET /api/teams` | Team information |

## 🔧 Extending with Real APIs

The application is designed to easily swap mock data with real API integrations:

### GitHub Integration
1. Create a GitHub App or use Personal Access Token
2. Update `server/src/services/github.ts` with API calls
3. Map GitHub webhook events to the activity feed

### Azure DevOps Integration
1. Configure Azure DevOps OAuth
2. Implement `server/src/services/azureDevOps.ts`
3. Connect pipeline endpoints to Azure Pipelines API

### GitLab Integration
1. Set up GitLab OAuth application
2. Create `server/src/services/gitlab.ts`
3. Integrate with GitLab CI/CD APIs

## 🎨 Customization

### Theming
Edit `tailwind.config.js` to customize:
- Color palette (accent colors, dark theme shades)
- Animations and transitions
- Component shadows and borders

### Adding New Widgets
1. Create component in `src/components/dashboard/`
2. Add TypeScript types in `src/types/`
3. Add API endpoint in `server/src/routes/`
4. Include in dashboard page

## 📝 Environment Variables

```env
# Frontend
VITE_API_URL=http://localhost:3001/api

# Backend
PORT=3001
NODE_ENV=development

# Future integrations
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
AZURE_DEVOPS_ORG=
AZURE_DEVOPS_PAT=
```

## 🧪 Development

### Build for Production
```bash
# Frontend
npm run build

# Backend
cd server
npm run build
```

## 📄 License

MIT License - feel free to use this for your organization's DevOps dashboard!

---

Built with ❤️ for engineering teams who value visibility and data-driven decisions.
