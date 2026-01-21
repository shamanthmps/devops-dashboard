import type {
    KPIMetric,
    PullRequest,
    Activity,
    RepositoryHealth,
    Pipeline,
    Team,
    DashboardFilters
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/**
 * Generic fetch wrapper with error handling
 */
async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
            'Content-Type': 'application/json',
        },
        ...options,
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || data;
}

/**
 * Build query string from filters
 */
function buildQueryString(filters: Partial<DashboardFilters>): string {
    const params = new URLSearchParams();

    if (filters.repository && filters.repository !== 'all') {
        params.append('repository', filters.repository);
    }
    if (filters.timeRange) {
        params.append('timeRange', filters.timeRange);
    }
    if (filters.team && filters.team !== 'all') {
        params.append('team', filters.team);
    }

    const queryString = params.toString();
    return queryString ? `?${queryString}` : '';
}

// Dashboard API endpoints
export const dashboardAPI = {
    /**
     * Fetch KPI metrics
     */
    getKPIs: (filters?: Partial<DashboardFilters>): Promise<KPIMetric[]> =>
        fetchAPI(`/dashboard/kpis${buildQueryString(filters || {})}`),

    /**
     * Fetch pull requests grouped by status
     */
    getPullRequests: (filters?: Partial<DashboardFilters>): Promise<PullRequest[]> =>
        fetchAPI(`/dashboard/pull-requests${buildQueryString(filters || {})}`),

    /**
     * Fetch live activity feed
     */
    getActivities: (filters?: Partial<DashboardFilters>): Promise<Activity[]> =>
        fetchAPI(`/dashboard/activities${buildQueryString(filters || {})}`),

    /**
     * Fetch repository health metrics
     */
    getRepositories: (filters?: Partial<DashboardFilters>): Promise<RepositoryHealth[]> =>
        fetchAPI(`/repositories${buildQueryString(filters || {})}`),

    /**
     * Fetch pipeline data
     */
    getPipelines: (filters?: Partial<DashboardFilters>): Promise<Pipeline[]> =>
        fetchAPI(`/pipelines${buildQueryString(filters || {})}`),

    /**
     * Fetch team data
     */
    getTeams: (filters?: Partial<DashboardFilters>): Promise<Team[]> =>
        fetchAPI(`/teams${buildQueryString(filters || {})}`),

    /**
     * Fetch all dashboard data at once
     */
    getDashboardData: async (filters?: Partial<DashboardFilters>) => {
        const [kpis, pullRequests, activities, repositories] = await Promise.all([
            dashboardAPI.getKPIs(filters),
            dashboardAPI.getPullRequests(filters),
            dashboardAPI.getActivities(filters),
            dashboardAPI.getRepositories(filters),
        ]);

        return { kpis, pullRequests, activities, repositories };
    },
};

export default dashboardAPI;
