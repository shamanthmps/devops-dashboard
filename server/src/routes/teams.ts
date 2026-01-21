import { Router } from 'express';
import { teamData } from '../mock-data/teams.js';

export const teamsRouter = Router();

/**
 * GET /api/teams
 * Returns all teams with their metrics
 */
teamsRouter.get('/', (_req, res) => {
    res.json({
        success: true,
        data: teamData,
        timestamp: new Date().toISOString()
    });
});

/**
 * GET /api/teams/:id
 * Returns a specific team's details
 */
teamsRouter.get('/:id', (req, res) => {
    const team = teamData.find(t => t.id === req.params.id);

    if (!team) {
        return res.status(404).json({
            success: false,
            error: 'Team not found'
        });
    }

    res.json({
        success: true,
        data: team,
        timestamp: new Date().toISOString()
    });
});
