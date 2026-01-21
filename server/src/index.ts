import express from 'express';
import cors from 'cors';
import { dashboardRouter } from './routes/dashboard.js';
import { repositoriesRouter } from './routes/repositories.js';
import { pipelinesRouter } from './routes/pipelines.js';
import { teamsRouter } from './routes/teams.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));
app.use(express.json());

// Request logging
app.use((req, _res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/api/dashboard', dashboardRouter);
app.use('/api/repositories', repositoriesRouter);
app.use('/api/pipelines', pipelinesRouter);
app.use('/api/teams', teamsRouter);

// Health check
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('Error:', err.message);
    res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
    console.log(`🚀 DevOps Dashboard API running on http://localhost:${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});
