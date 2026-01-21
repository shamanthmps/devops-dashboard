import { create } from 'zustand';
import type {
    DashboardFilters,
    KPIMetric,
    PullRequest,
    Activity,
    RepositoryHealth,
    Pipeline,
    Team
} from '../types';

interface DashboardState {
    // Filters
    filters: DashboardFilters;
    setFilters: (filters: Partial<DashboardFilters>) => void;

    // Data
    kpis: KPIMetric[];
    pullRequests: PullRequest[];
    activities: Activity[];
    repositories: RepositoryHealth[];
    pipelines: Pipeline[];
    teams: Team[];

    // Loading states
    isLoading: boolean;
    error: string | null;

    // Actions
    setKPIs: (kpis: KPIMetric[]) => void;
    setPullRequests: (prs: PullRequest[]) => void;
    setActivities: (activities: Activity[]) => void;
    setRepositories: (repos: RepositoryHealth[]) => void;
    setPipelines: (pipelines: Pipeline[]) => void;
    setTeams: (teams: Team[]) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;

    // Auto-refresh
    autoRefresh: boolean;
    refreshInterval: number;
    setAutoRefresh: (enabled: boolean) => void;
    setRefreshInterval: (interval: number) => void;

    // View settings
    viewMode: 'engineer' | 'manager';
    setViewMode: (mode: 'engineer' | 'manager') => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
    // Default filter values
    filters: {
        repository: 'all',
        timeRange: '7d',
        team: 'all',
    },
    setFilters: (newFilters) =>
        set((state) => ({
            filters: { ...state.filters, ...newFilters },
        })),

    // Data stores
    kpis: [],
    pullRequests: [],
    activities: [],
    repositories: [],
    pipelines: [],
    teams: [],

    // Loading state
    isLoading: false,
    error: null,

    // Data setters
    setKPIs: (kpis) => set({ kpis }),
    setPullRequests: (pullRequests) => set({ pullRequests }),
    setActivities: (activities) => set({ activities }),
    setRepositories: (repositories) => set({ repositories }),
    setPipelines: (pipelines) => set({ pipelines }),
    setTeams: (teams) => set({ teams }),
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),

    // Auto-refresh settings
    autoRefresh: true,
    refreshInterval: 30000, // 30 seconds
    setAutoRefresh: (autoRefresh) => set({ autoRefresh }),
    setRefreshInterval: (refreshInterval) => set({ refreshInterval }),

    // View settings for role-based views
    viewMode: 'manager',
    setViewMode: (viewMode) => set({ viewMode }),
}));

// Selector hooks for performance optimization
export const useFilters = () => useDashboardStore((state) => state.filters);
export const useKPIs = () => useDashboardStore((state) => state.kpis);
export const usePullRequests = () => useDashboardStore((state) => state.pullRequests);
export const useActivities = () => useDashboardStore((state) => state.activities);
export const useRepositories = () => useDashboardStore((state) => state.repositories);
export const usePipelines = () => useDashboardStore((state) => state.pipelines);
export const useTeams = () => useDashboardStore((state) => state.teams);
