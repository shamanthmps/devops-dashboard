/**
 * Mock Pipeline data
 * Structured to match the Pipeline interface
 */

const now = new Date();

export const pipelineData = [
    {
        id: 'pipe-1',
        name: 'Build & Deploy Frontend',
        repository: 'frontend-app',
        branch: 'main',
        status: 'success' as const,
        triggeredBy: {
            id: 'user-1',
            name: 'Sarah Chen',
            avatar: ''
        },
        triggeredAt: new Date(now.getTime() - 1000 * 60 * 15).toISOString(),
        duration: 245000,
        stages: [
            { id: 's1', name: 'Build', status: 'success' as const, duration: 120000 },
            { id: 's2', name: 'Test', status: 'success' as const, duration: 80000 },
            { id: 's3', name: 'Deploy', status: 'success' as const, duration: 45000 }
        ]
    },
    {
        id: 'pipe-2',
        name: 'API Integration Tests',
        repository: 'backend-api',
        branch: 'feature/auth-v2',
        status: 'running' as const,
        triggeredBy: {
            id: 'user-2',
            name: 'Marcus Johnson',
            avatar: ''
        },
        triggeredAt: new Date(now.getTime() - 1000 * 60 * 5).toISOString(),
        stages: [
            { id: 's1', name: 'Build', status: 'success' as const, duration: 95000 },
            { id: 's2', name: 'Unit Tests', status: 'success' as const, duration: 120000 },
            { id: 's3', name: 'Integration', status: 'running' as const },
            { id: 's4', name: 'Deploy Staging', status: 'pending' as const }
        ]
    },
    {
        id: 'pipe-3',
        name: 'Mobile App Build',
        repository: 'mobile-app',
        branch: 'release/2.5',
        status: 'failed' as const,
        triggeredBy: {
            id: 'user-8',
            name: 'Riley Taylor',
            avatar: ''
        },
        triggeredAt: new Date(now.getTime() - 1000 * 60 * 45).toISOString(),
        duration: 180000,
        stages: [
            { id: 's1', name: 'Install', status: 'success' as const, duration: 30000 },
            { id: 's2', name: 'Build iOS', status: 'success' as const, duration: 90000 },
            { id: 's3', name: 'Build Android', status: 'failed' as const, duration: 60000 }
        ]
    },
    {
        id: 'pipe-4',
        name: 'Data Pipeline Sync',
        repository: 'data-pipeline',
        branch: 'main',
        status: 'success' as const,
        triggeredBy: {
            id: 'bot-1',
            name: 'DevOps Bot',
            avatar: ''
        },
        triggeredAt: new Date(now.getTime() - 1000 * 60 * 120).toISOString(),
        duration: 320000,
        stages: [
            { id: 's1', name: 'Extract', status: 'success' as const, duration: 100000 },
            { id: 's2', name: 'Transform', status: 'success' as const, duration: 150000 },
            { id: 's3', name: 'Load', status: 'success' as const, duration: 70000 }
        ]
    },
    {
        id: 'pipe-5',
        name: 'Security Scan',
        repository: 'backend-api',
        branch: 'main',
        status: 'pending' as const,
        triggeredBy: {
            id: 'user-1',
            name: 'Sarah Chen',
            avatar: ''
        },
        triggeredAt: new Date(now.getTime() - 1000 * 60 * 2).toISOString(),
        stages: [
            { id: 's1', name: 'SAST', status: 'pending' as const },
            { id: 's2', name: 'DAST', status: 'pending' as const },
            { id: 's3', name: 'Dependency Check', status: 'pending' as const }
        ]
    }
];
