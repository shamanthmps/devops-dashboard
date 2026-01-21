import { TrendingUp, TrendingDown, ExternalLink } from 'lucide-react';
import type { RepositoryHealth } from '../../types';

interface ProgressBarProps {
    value: number;
    label: string;
    color: 'green' | 'yellow' | 'red' | 'blue' | 'purple';
}

const colorClasses = {
    green: 'bg-accent-green',
    yellow: 'bg-accent-yellow',
    red: 'bg-accent-red',
    blue: 'bg-accent-blue',
    purple: 'bg-accent-purple',
};

function getColorByValue(value: number): 'green' | 'yellow' | 'red' {
    if (value >= 80) return 'green';
    if (value >= 50) return 'yellow';
    return 'red';
}

function ProgressBar({ value, label, color }: ProgressBarProps) {
    return (
        <div className="space-y-1">
            <div className="flex justify-between text-xs">
                <span className="text-gray-400">{label}</span>
                <span className="text-gray-300 font-medium">{value}%</span>
            </div>
            <div className="progress-bar">
                <div
                    className={`progress-bar-fill ${colorClasses[color]}`}
                    style={{ width: `${value}%` }}
                />
            </div>
        </div>
    );
}

interface RepoHealthCardProps {
    repo: RepositoryHealth;
}

export function RepoHealthCard({ repo }: RepoHealthCardProps) {
    const TrendIcon = repo.trend === 'up' ? TrendingUp : repo.trend === 'down' ? TrendingDown : null;
    const trendColor = repo.trend === 'up' ? 'text-accent-green' : repo.trend === 'down' ? 'text-accent-red' : 'text-gray-400';

    return (
        <div className="card card-hover p-4">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="font-semibold text-white">{repo.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                        Last updated: {repo.lastUpdated}
                    </p>
                </div>
                <div className={`flex items-center gap-1 ${trendColor}`}>
                    {TrendIcon && <TrendIcon size={16} />}
                    <span className="text-sm font-medium">
                        {repo.trendValue > 0 ? '+' : ''}{repo.trendValue}
                    </span>
                </div>
            </div>

            {/* Metrics */}
            <div className="space-y-3">
                <ProgressBar
                    label="Code Quality"
                    value={repo.metrics.codeQuality}
                    color={getColorByValue(repo.metrics.codeQuality)}
                />
                <ProgressBar
                    label="Test Coverage"
                    value={repo.metrics.testCoverage}
                    color={getColorByValue(repo.metrics.testCoverage)}
                />
                <ProgressBar
                    label="Security Score"
                    value={repo.metrics.securityScore}
                    color={repo.metrics.securityScore >= 80 ? 'green' : repo.metrics.securityScore >= 50 ? 'yellow' : 'red'}
                />
                <ProgressBar
                    label="Performance"
                    value={repo.metrics.performance}
                    color={getColorByValue(repo.metrics.performance)}
                />
            </div>

            {/* View Details Link */}
            <button className="w-full mt-4 py-2 text-sm text-accent-cyan hover:bg-dark-700 rounded-lg transition-all duration-200 flex items-center justify-center gap-2">
                <span>View Details</span>
                <ExternalLink size={14} />
            </button>
        </div>
    );
}

interface RepoHealthSectionProps {
    repositories: RepositoryHealth[];
}

export function RepoHealthSection({ repositories }: RepoHealthSectionProps) {
    return (
        <div>
            {/* Section Header */}
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Repository Health</h2>
                <button className="btn-secondary text-xs">View All</button>
            </div>

            {/* Repository Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {repositories.map((repo) => (
                    <RepoHealthCard key={repo.id} repo={repo} />
                ))}
            </div>
        </div>
    );
}

export default RepoHealthCard;
