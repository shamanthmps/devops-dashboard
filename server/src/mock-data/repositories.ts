/**
 * Mock Repository Health data
 * Structured to match the RepositoryHealth interface
 */

export const repositoryData = [
    {
        id: 'repo-1',
        name: 'frontend-app',
        lastUpdated: '2h ago',
        updatedBy: 'Sarah Chen',
        metrics: {
            codeQuality: 87,
            testCoverage: 76,
            securityScore: 92,
            performance: 84
        },
        trend: 'up' as const,
        trendValue: 5
    },
    {
        id: 'repo-2',
        name: 'backend-api',
        lastUpdated: '30m ago',
        updatedBy: 'Marcus Johnson',
        metrics: {
            codeQuality: 92,
            testCoverage: 84,
            securityScore: 88,
            performance: 90
        },
        trend: 'up' as const,
        trendValue: 3
    },
    {
        id: 'repo-3',
        name: 'mobile-app',
        lastUpdated: '4h ago',
        updatedBy: 'Riley Taylor',
        metrics: {
            codeQuality: 78,
            testCoverage: 65,
            securityScore: 75,
            performance: 82
        },
        trend: 'down' as const,
        trendValue: -2
    },
    {
        id: 'repo-4',
        name: 'data-pipeline',
        lastUpdated: '1h ago',
        updatedBy: 'Alex Kim',
        metrics: {
            codeQuality: 95,
            testCoverage: 91,
            securityScore: 94,
            performance: 88
        },
        trend: 'up' as const,
        trendValue: 7
    }
];
