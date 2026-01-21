/**
 * Mock Team data
 * Structured to match the Team interface
 */

export const teamData = [
    {
        id: 'team-1',
        name: 'Platform Team',
        members: [
            {
                id: 'user-1',
                name: 'Sarah Chen',
                avatar: '',
                email: 'sarah@company.com',
                role: 'Tech Lead',
                contributions: 156,
                reviewsCompleted: 89,
                prsOpened: 34
            },
            {
                id: 'user-2',
                name: 'Marcus Johnson',
                avatar: '',
                email: 'marcus@company.com',
                role: 'Senior Engineer',
                contributions: 124,
                reviewsCompleted: 67,
                prsOpened: 28
            },
            {
                id: 'user-3',
                name: 'Elena Rodriguez',
                avatar: '',
                email: 'elena@company.com',
                role: 'Engineer',
                contributions: 98,
                reviewsCompleted: 45,
                prsOpened: 22
            },
            {
                id: 'user-4',
                name: 'David Park',
                avatar: '',
                email: 'david@company.com',
                role: 'Engineer',
                contributions: 87,
                reviewsCompleted: 38,
                prsOpened: 19
            }
        ],
        repositories: ['frontend-app', 'backend-api'],
        metrics: {
            activePRs: 12,
            avgReviewTime: 2.4,
            deploymentFrequency: 3.2,
            successRate: 94.2
        }
    },
    {
        id: 'team-2',
        name: 'DevOps Team',
        members: [
            {
                id: 'user-5',
                name: 'Alex Kim',
                avatar: '',
                email: 'alex@company.com',
                role: 'DevOps Lead',
                contributions: 189,
                reviewsCompleted: 112,
                prsOpened: 41
            },
            {
                id: 'user-6',
                name: 'Jordan Smith',
                avatar: '',
                email: 'jordan@company.com',
                role: 'SRE',
                contributions: 145,
                reviewsCompleted: 78,
                prsOpened: 32
            },
            {
                id: 'user-7',
                name: 'Casey Brown',
                avatar: '',
                email: 'casey@company.com',
                role: 'DevOps Engineer',
                contributions: 112,
                reviewsCompleted: 56,
                prsOpened: 25
            }
        ],
        repositories: ['data-pipeline', 'infra-config'],
        metrics: {
            activePRs: 8,
            avgReviewTime: 1.8,
            deploymentFrequency: 5.1,
            successRate: 97.5
        }
    },
    {
        id: 'team-3',
        name: 'Mobile Team',
        members: [
            {
                id: 'user-8',
                name: 'Riley Taylor',
                avatar: '',
                email: 'riley@company.com',
                role: 'Mobile Lead',
                contributions: 134,
                reviewsCompleted: 71,
                prsOpened: 29
            },
            {
                id: 'user-9',
                name: 'Morgan Lee',
                avatar: '',
                email: 'morgan@company.com',
                role: 'iOS Developer',
                contributions: 98,
                reviewsCompleted: 48,
                prsOpened: 21
            },
            {
                id: 'user-10',
                name: 'Jamie Wilson',
                avatar: '',
                email: 'jamie@company.com',
                role: 'Android Developer',
                contributions: 92,
                reviewsCompleted: 44,
                prsOpened: 19
            }
        ],
        repositories: ['mobile-app'],
        metrics: {
            activePRs: 6,
            avgReviewTime: 3.1,
            deploymentFrequency: 2.0,
            successRate: 91.8
        }
    }
];
