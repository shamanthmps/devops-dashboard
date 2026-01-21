import { Router } from 'express';
import { pipelineData } from '../mock-data/pipelines.js';

export const pipelinesRouter = Router();

/**
 * GET /api/pipelines
 * Returns all pipeline runs
 */
pipelinesRouter.get('/', (req, res) => {
    let pipelines = [...pipelineData];

    // Filter by status if provided
    const { status } = req.query;
    if (status && status !== 'all') {
        pipelines = pipelines.filter(p => p.status === status);
    }

    res.json({
        success: true,
        data: pipelines,
        timestamp: new Date().toISOString()
    });
});

/**
 * GET /api/pipelines/:id
 * Returns a specific pipeline's details
 */
pipelinesRouter.get('/:id', (req, res) => {
    const pipeline = pipelineData.find(p => p.id === req.params.id);

    if (!pipeline) {
        return res.status(404).json({
            success: false,
            error: 'Pipeline not found'
        });
    }

    res.json({
        success: true,
        data: pipeline,
        timestamp: new Date().toISOString()
    });
});
