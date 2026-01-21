import { Router } from 'express';
import { repositoryData } from '../mock-data/repositories.js';

export const repositoriesRouter = Router();

/**
 * GET /api/repositories
 * Returns repository health metrics
 */
repositoriesRouter.get('/', (_req, res) => {
    res.json({
        success: true,
        data: repositoryData,
        timestamp: new Date().toISOString()
    });
});

/**
 * GET /api/repositories/:id
 * Returns a specific repository's details
 */
repositoriesRouter.get('/:id', (req, res) => {
    const repo = repositoryData.find(r => r.id === req.params.id);

    if (!repo) {
        return res.status(404).json({
            success: false,
            error: 'Repository not found'
        });
    }

    res.json({
        success: true,
        data: repo,
        timestamp: new Date().toISOString()
    });
});
