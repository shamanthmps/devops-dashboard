// Pull Request Types
export type PRPriority = 'high' | 'medium' | 'low';
export type PRStatus = 'incoming' | 'in-progress' | 'review' | 'merged';

export interface PullRequest {
    id: string;
    title: string;
    description?: string;
    repository: string;
    author: Author;
    priority: PRPriority;
    status: PRStatus;
    createdAt: string;
    updatedAt: string;
    comments: number;
    approvals: number;
    reviewers: Author[];
    labels: string[];
    branch: string;
    targetBranch: string;
}

export interface Author {
    id: string;
    name: string;
    avatar: string;
    role?: string;
}

// Activity Feed Types
export type ActivityType =
    | 'pr_merged'
    | 'pr_opened'
    | 'pr_approved'
    | 'deployment_completed'
    | 'deployment_failed'
    | 'pipeline_failed'
    | 'pipeline_success'
    | 'code_pushed'
    | 'review_requested';

export interface Activity {
    id: string;
    type: ActivityType;
    title: string;
    description: string;
    author: Author;
    timestamp: string;
    repository?: string;
    metadata?: Record<string, unknown>;
}

// Repository Health Types
export interface RepositoryHealth {
    id: string;
    name: string;
    lastUpdated: string;
    updatedBy?: string;
    metrics: {
        codeQuality: number;
        testCoverage: number;
        securityScore: number;
        performance: number;
    };
    trend: 'up' | 'down' | 'stable';
    trendValue: number;
}

// KPI Types
export interface KPIMetric {
    id: string;
    title: string;
    value: number | string;
    unit?: string;
    change: number;
    changeType: 'increase' | 'decrease' | 'neutral';
    trend: number[]; // Sparkline data
    icon: string;
    color: string;
}

// Pipeline Types
export type PipelineStatus = 'running' | 'success' | 'failed' | 'pending' | 'cancelled';

export interface Pipeline {
    id: string;
    name: string;
    repository: string;
    branch: string;
    status: PipelineStatus;
    triggeredBy: Author;
    triggeredAt: string;
    duration?: number;
    stages: PipelineStage[];
}

export interface PipelineStage {
    id: string;
    name: string;
    status: PipelineStatus;
    duration?: number;
}

// Team Types
export interface Team {
    id: string;
    name: string;
    members: TeamMember[];
    repositories: string[];
    metrics: {
        activePRs: number;
        avgReviewTime: number;
        deploymentFrequency: number;
        successRate: number;
    };
}

export interface TeamMember extends Author {
    email: string;
    contributions: number;
    reviewsCompleted: number;
    prsOpened: number;
}

// Filter Types
export interface DashboardFilters {
    repository: string;
    timeRange: '7d' | '14d' | '30d' | '90d';
    team: string;
}

// API Response Types
export interface APIResponse<T> {
    data: T;
    success: boolean;
    error?: string;
    timestamp: string;
}
