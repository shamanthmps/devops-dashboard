import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { useDashboardStore } from '../../store/dashboardStore';
import { useEffect, useCallback } from 'react';
import { dashboardAPI } from '../../services/api';

export function Layout() {
    const {
        setKPIs,
        setPullRequests,
        setActivities,
        setRepositories,
        setLoading,
        setError,
        filters,
        autoRefresh,
        refreshInterval
    } = useDashboardStore();

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const data = await dashboardAPI.getDashboardData(filters);

            setKPIs(data.kpis);
            setPullRequests(data.pullRequests);
            setActivities(data.activities);
            setRepositories(data.repositories);
        } catch (err) {
            console.error('Failed to fetch dashboard data:', err);
            setError(err instanceof Error ? err.message : 'Failed to fetch data');
        } finally {
            setLoading(false);
        }
    }, [filters, setKPIs, setPullRequests, setActivities, setRepositories, setLoading, setError]);

    // Initial data fetch
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Auto-refresh
    useEffect(() => {
        if (!autoRefresh) return;

        const interval = setInterval(fetchData, refreshInterval);
        return () => clearInterval(interval);
    }, [autoRefresh, refreshInterval, fetchData]);

    return (
        <div className="min-h-screen bg-dark-900">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content Area */}
            <div className="ml-64 transition-all duration-300">
                {/* Top Bar */}
                <TopBar onRefresh={fetchData} />

                {/* Page Content */}
                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default Layout;
