import { KPIGrid } from '../components/dashboard/KPICard';
import { PRBoard } from '../components/dashboard/PRBoard';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { RepoHealthSection } from '../components/dashboard/RepoHealthCard';
import { useDashboardStore } from '../store/dashboardStore';
import { Loader2 } from 'lucide-react';

export function Dashboard() {
    const { kpis, pullRequests, activities, repositories, isLoading, error } = useDashboardStore();

    if (error) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <p className="text-red-400 mb-2">Failed to load dashboard data</p>
                    <p className="text-gray-500 text-sm">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-2">Dashboard Overview</h1>
                <p className="text-gray-400">
                    Comprehensive GitHub activity monitoring and workflow insights with real-time CI/CD pipeline tracking.
                </p>
            </div>

            {/* Loading Indicator */}
            {isLoading && (
                <div className="fixed top-20 right-6 flex items-center gap-2 bg-dark-700 px-3 py-2 rounded-lg text-sm text-gray-300">
                    <Loader2 size={16} className="animate-spin" />
                    <span>Refreshing...</span>
                </div>
            )}

            {/* KPI Cards Row */}
            <section>
                <KPIGrid metrics={kpis} />
            </section>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* PR Workflow Board - Takes 2 columns */}
                <div className="lg:col-span-2">
                    <PRBoard pullRequests={pullRequests} />
                </div>

                {/* Activity Feed - Takes 1 column */}
                <div className="lg:col-span-1">
                    <ActivityFeed activities={activities} maxItems={8} />
                </div>
            </div>

            {/* Repository Health Section */}
            <section>
                <RepoHealthSection repositories={repositories} />
            </section>
        </div>
    );
}

export default Dashboard;
