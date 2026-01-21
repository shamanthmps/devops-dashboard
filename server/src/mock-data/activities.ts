/**
 * Mock Activity Feed data
 * Structured to match the Activity interface
 */

const now = new Date();

export const activityData = [
    {
        id: 'act-1',
        type: 'pr_merged' as const,
        title: 'Pull Request Merged',
        description: 'Pushed 3 commits implementing user analytics dashboard',
        author: {
            id: 'user-1',
            name: 'Sarah Chen',
            avatar: ''
        },
        timestamp: new Date(now.getTime() - 1000 * 60 * 5).toISOString(),
        repository: 'frontend-app'
    },
    {
        id: 'act-2',
        type: 'deployment_completed' as const,
        title: 'Deployment Completed',
        description: 'Successfully deployed v2.4.1 to production environment',
        author: {
            id: 'bot-1',
            name: 'DevOps Bot',
            avatar: ''
        },
        timestamp: new Date(now.getTime() - 1000 * 60 * 12).toISOString(),
        repository: 'backend-api'
    },
    {
        id: 'act-3',
        type: 'pipeline_failed' as const,
        title: 'Pipeline Failed',
        description: 'Build #1847 failed on test suite - 3 tests failing',
        author: {
            id: 'bot-2',
            name: 'CI Pipeline',
            avatar: ''
        },
        timestamp: new Date(now.getTime() - 1000 * 60 * 25).toISOString(),
        repository: 'mobile-app'
    },
    {
        id: 'act-4',
        type: 'pr_approved' as const,
        title: 'Pull Request Approved',
        description: 'Approved PR #342: Add caching layer for API responses',
        author: {
            id: 'user-2',
            name: 'Marcus Johnson',
            avatar: ''
        },
        timestamp: new Date(now.getTime() - 1000 * 60 * 38).toISOString(),
        repository: 'backend-api'
    },
    {
        id: 'act-5',
        type: 'code_pushed' as const,
        title: 'Code Pushed',
        description: 'Pushed 5 commits to feature/oauth-auth branch',
        author: {
            id: 'user-1',
            name: 'Sarah Chen',
            avatar: ''
        },
        timestamp: new Date(now.getTime() - 1000 * 60 * 45).toISOString(),
        repository: 'frontend-app'
    },
    {
        id: 'act-6',
        type: 'review_requested' as const,
        title: 'Review Requested',
        description: 'Requested review for PR #356: Fix memory leak in data pipeline',
        author: {
            id: 'user-5',
            name: 'Alex Kim',
            avatar: ''
        },
        timestamp: new Date(now.getTime() - 1000 * 60 * 60).toISOString(),
        repository: 'data-pipeline'
    },
    {
        id: 'act-7',
        type: 'pipeline_success' as const,
        title: 'Pipeline Success',
        description: 'Build #1846 completed successfully - all 247 tests passed',
        author: {
            id: 'bot-2',
            name: 'CI Pipeline',
            avatar: ''
        },
        timestamp: new Date(now.getTime() - 1000 * 60 * 72).toISOString(),
        repository: 'backend-api'
    },
    {
        id: 'act-8',
        type: 'deployment_completed' as const,
        title: 'Deployment Completed',
        description: 'Successfully deployed v1.8.0 to staging environment',
        author: {
            id: 'bot-1',
            name: 'DevOps Bot',
            avatar: ''
        },
        timestamp: new Date(now.getTime() - 1000 * 60 * 90).toISOString(),
        repository: 'mobile-app'
    },
    {
        id: 'act-9',
        type: 'pr_merged' as const,
        title: 'Pull Request Merged',
        description: 'Merged PR #339: Implement caching layer for API responses',
        author: {
            id: 'user-6',
            name: 'Jordan Smith',
            avatar: ''
        },
        timestamp: new Date(now.getTime() - 1000 * 60 * 115).toISOString(),
        repository: 'backend-api'
    },
    {
        id: 'act-10',
        type: 'pr_opened' as const,
        title: 'Pull Request Opened',
        description: 'Opened PR #358: Add dark mode toggle to settings page',
        author: {
            id: 'user-3',
            name: 'Elena Rodriguez',
            avatar: ''
        },
        timestamp: new Date(now.getTime() - 1000 * 60 * 140).toISOString(),
        repository: 'frontend-app'
    }
];
