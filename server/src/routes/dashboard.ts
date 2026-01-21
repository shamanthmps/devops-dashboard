import { Router } from 'express';
import { kpiData } from '../mock-data/kpis.js';
import { pullRequestData } from '../mock-data/pull-requests.js';
import { activityData } from '../mock-data/activities.js';

export const dashboardRouter = Router();

/**
 * GET /api/dashboard/kpis
 * Returns KPI metrics for the dashboard cards
 */
dashboardRouter.get('/kpis', (_req, res) => {
    res.json({
        success: true,
        data: kpiData,
        timestamp: new Date().toISOString()
    });
});

/**
 * GET /api/dashboard/pull-requests
 * Returns pull requests grouped by status for the Kanban board
 */
dashboardRouter.get('/pull-requests', (req, res) => {
    let prs = [...pullRequestData];

    // Filter by repository if provided
    const { repository } = req.query;
    if (repository && repository !== 'all') {
        prs = prs.filter(pr => pr.repository === repository);
    }

    res.json({
        success: true,
        data: prs,
        timestamp: new Date().toISOString()
    });
});

/**
 * GET /api/dashboard/activities
 * Returns recent activity feed items
 */
dashboardRouter.get('/activities', (_req, res) => {
    res.json({
        success: true,
        data: activityData,
        timestamp: new Date().toISOString()
    });
});
