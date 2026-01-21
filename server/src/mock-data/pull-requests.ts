/**
 * Mock Pull Request data
 * Structured to match the PullRequest interface
 */

const now = new Date();

export const pullRequestData = [
    // Incoming PRs
    {
        id: 'pr-1',
        title: 'Implement user authentication with OAuth 2.0 and JWT tokens',
        description: 'Add OAuth 2.0 authentication flow with JWT token management',
        repository: 'frontend-app',
        author: {
            id: 'user-1',
            name: 'Sarah Chen',
            avatar: '',
            role: 'Tech Lead'
        },
        priority: 'high' as const,
        status: 'incoming' as const,
        createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 2).toISOString(),
        updatedAt: new Date(now.getTime() - 1000 * 60 * 30).toISOString(),
        comments: 5,
        approvals: 1,
        reviewers: [],
        labels: ['feature', 'security'],
        branch: 'feature/oauth-auth',
        targetBranch: 'main'
    },
    {
        id: 'pr-2',
        title: 'Add dark mode toggle to settings page',
        repository: 'frontend-app',
        author: {
            id: 'user-3',
            name: 'Elena Rodriguez',
            avatar: ''
        },
        priority: 'low' as const,
        status: 'incoming' as const,
        createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 5).toISOString(),
        updatedAt: new Date(now.getTime() - 1000 * 60 * 60).toISOString(),
        comments: 2,
        approvals: 0,
        reviewers: [],
        labels: ['enhancement'],
        branch: 'feature/dark-mode',
        targetBranch: 'main'
    },
    // In Progress PRs
    {
        id: 'pr-3',
        title: 'Fix memory leak in data processing pipeline',
        repository: 'backend-api',
        author: {
            id: 'user-2',
            name: 'Marcus Johnson',
            avatar: ''
        },
        priority: 'high' as const,
        status: 'in-progress' as const,
        createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 8).toISOString(),
        updatedAt: new Date(now.getTime() - 1000 * 60 * 15).toISOString(),
        comments: 8,
        approvals: 0,
        reviewers: [],
        labels: ['bug', 'performance'],
        branch: 'fix/memory-leak',
        targetBranch: 'main'
    },
    {
        id: 'pr-4',
        title: 'Refactor API endpoints for v2 specification',
        repository: 'backend-api',
        author: {
            id: 'user-5',
            name: 'Alex Kim',
            avatar: ''
        },
        priority: 'medium' as const,
        status: 'in-progress' as const,
        createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 24).toISOString(),
        updatedAt: new Date(now.getTime() - 1000 * 60 * 45).toISOString(),
        comments: 4,
        approvals: 1,
        reviewers: [],
        labels: ['refactor', 'breaking-change'],
        branch: 'refactor/api-v2',
        targetBranch: 'develop'
    },
    // Review PRs
    {
        id: 'pr-5',
        title: 'Add comprehensive test suite for payment module',
        repository: 'backend-api',
        author: {
            id: 'user-6',
            name: 'Jordan Smith',
            avatar: ''
        },
        priority: 'medium' as const,
        status: 'review' as const,
        createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 12).toISOString(),
        updatedAt: new Date(now.getTime() - 1000 * 60 * 5).toISOString(),
        comments: 12,
        approvals: 2,
        reviewers: [],
        labels: ['testing'],
        branch: 'test/payment-module',
        targetBranch: 'main'
    },
    {
        id: 'pr-6',
        title: 'Update dependencies and fix security vulnerabilities',
        repository: 'mobile-app',
        author: {
            id: 'user-8',
            name: 'Riley Taylor',
            avatar: ''
        },
        priority: 'high' as const,
        status: 'review' as const,
        createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 6).toISOString(),
        updatedAt: new Date(now.getTime() - 1000 * 60 * 20).toISOString(),
        comments: 6,
        approvals: 1,
        reviewers: [],
        labels: ['security', 'dependencies'],
        branch: 'chore/update-deps',
        targetBranch: 'main'
    },
    // Merged PRs
    {
        id: 'pr-7',
        title: 'Implement caching layer for API responses',
        repository: 'backend-api',
        author: {
            id: 'user-1',
            name: 'Sarah Chen',
            avatar: ''
        },
        priority: 'medium' as const,
        status: 'merged' as const,
        createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 48).toISOString(),
        updatedAt: new Date(now.getTime() - 1000 * 60 * 60 * 2).toISOString(),
        comments: 15,
        approvals: 3,
        reviewers: [],
        labels: ['performance', 'feature'],
        branch: 'feature/caching',
        targetBranch: 'main'
    },
    {
        id: 'pr-8',
        title: 'Add analytics tracking for user engagement',
        repository: 'frontend-app',
        author: {
            id: 'user-3',
            name: 'Elena Rodriguez',
            avatar: ''
        },
        priority: 'low' as const,
        status: 'merged' as const,
        createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 72).toISOString(),
        updatedAt: new Date(now.getTime() - 1000 * 60 * 60 * 4).toISOString(),
        comments: 7,
        approvals: 2,
        reviewers: [],
        labels: ['analytics', 'feature'],
        branch: 'feature/analytics',
        targetBranch: 'main'
    }
];
