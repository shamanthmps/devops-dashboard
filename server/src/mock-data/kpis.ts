/**
 * Mock KPI metrics data
 * Structured to match the KPIMetric interface
 */
export const kpiData = [
    {
        id: 'active-prs',
        title: 'Active Pull Requests',
        value: 24,
        change: 12,
        changeType: 'increase' as const,
        trend: [18, 22, 19, 25, 21, 28, 24],
        icon: 'pull-requests',
        color: 'cyan'
    },
    {
        id: 'success-rate',
        title: 'CI/CD Success Rate',
        value: '94.2%',
        change: 3,
        changeType: 'increase' as const,
        trend: [88, 91, 89, 93, 90, 95, 94],
        icon: 'success-rate',
        color: 'green'
    },
    {
        id: 'review-time',
        title: 'Average Review Time',
        value: '2.4h',
        change: -8,
        changeType: 'decrease' as const,
        trend: [3.2, 2.8, 3.0, 2.6, 2.5, 2.3, 2.4],
        icon: 'review-time',
        color: 'purple'
    },
    {
        id: 'deployments',
        title: 'Deployment Frequency',
        value: '3.2/day',
        change: 15,
        changeType: 'increase' as const,
        trend: [2.1, 2.4, 2.8, 3.0, 2.9, 3.4, 3.2],
        icon: 'deployments',
        color: 'orange'
    }
];
