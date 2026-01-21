import {
    Search,
    Bell,
    RefreshCw,
    User,
    ChevronDown,
    Clock
} from 'lucide-react';
import { useDashboardStore } from '../../store/dashboardStore';

interface TopBarProps {
    onRefresh?: () => void;
}

const repositories = [
    { value: 'all', label: 'All Repositories' },
    { value: 'frontend-app', label: 'frontend-app' },
    { value: 'backend-api', label: 'backend-api' },
    { value: 'mobile-app', label: 'mobile-app' },
    { value: 'data-pipeline', label: 'data-pipeline' },
];

const timeRanges = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '14d', label: 'Last 14 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
];

const teams = [
    { value: 'all', label: 'All Teams' },
    { value: 'platform', label: 'Platform Team' },
    { value: 'frontend', label: 'Frontend Team' },
    { value: 'backend', label: 'Backend Team' },
    { value: 'devops', label: 'DevOps Team' },
];

export function TopBar({ onRefresh }: TopBarProps) {
    const { filters, setFilters, autoRefresh, setAutoRefresh } = useDashboardStore();

    return (
        <header className="h-16 bg-dark-800/80 backdrop-blur-md border-b border-dark-600 flex items-center justify-between px-6 sticky top-0 z-40">
            {/* Left Section - Filters */}
            <div className="flex items-center gap-4">
                {/* Repository Filter */}
                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Repository</span>
                    <div className="relative">
                        <select
                            value={filters.repository}
                            onChange={(e) => setFilters({ repository: e.target.value })}
                            className="select min-w-[160px]"
                        >
                            {repositories.map((repo) => (
                                <option key={repo.value} value={repo.value}>
                                    {repo.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Time Range Filter */}
                <div className="flex items-center gap-2">
                    <Clock size={14} className="text-gray-500" />
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Time Range</span>
                    <select
                        value={filters.timeRange}
                        onChange={(e) => setFilters({ timeRange: e.target.value as '7d' | '14d' | '30d' | '90d' })}
                        className="select min-w-[140px]"
                    >
                        {timeRanges.map((range) => (
                            <option key={range.value} value={range.value}>
                                {range.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Team Filter */}
                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 uppercase tracking-wider">Team</span>
                    <select
                        value={filters.team}
                        onChange={(e) => setFilters({ team: e.target.value })}
                        className="select min-w-[140px]"
                    >
                        {teams.map((team) => (
                            <option key={team.value} value={team.value}>
                                {team.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Right Section - Actions */}
            <div className="flex items-center gap-3">
                {/* Live Indicator */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-700 border border-dark-600">
                    <div className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-accent-green animate-pulse' : 'bg-gray-500'}`} />
                    <span className="text-xs font-medium text-gray-300">
                        {autoRefresh ? 'Live' : 'Paused'}
                    </span>
                    <button
                        onClick={() => setAutoRefresh(!autoRefresh)}
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <ChevronDown size={14} />
                    </button>
                </div>

                {/* Refresh Button */}
                <button
                    onClick={onRefresh}
                    className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-700 transition-all duration-200"
                    title="Refresh data"
                >
                    <RefreshCw size={18} />
                </button>

                {/* Search */}
                <button className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-700 transition-all duration-200">
                    <Search size={18} />
                </button>

                {/* Notifications */}
                <button className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-700 transition-all duration-200 relative">
                    <Bell size={18} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-accent-orange rounded-full" />
                </button>

                {/* User Menu */}
                <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-dark-700 transition-all duration-200">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
                        <User size={16} className="text-white" />
                    </div>
                </button>
            </div>
        </header>
    );
}

export default TopBar;
