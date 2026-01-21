import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import {
    GitPullRequest,
    CheckCircle2,
    Clock,
    Rocket
} from 'lucide-react';
import type { KPIMetric } from '../../types';

interface KPICardProps {
    metric: KPIMetric;
}

// Icon mapping for KPI cards
const iconMap: Record<string, React.ReactNode> = {
    'pull-requests': <GitPullRequest size={24} />,
    'success-rate': <CheckCircle2 size={24} />,
    'review-time': <Clock size={24} />,
    'deployments': <Rocket size={24} />,
};

// Color mapping for KPI cards
const colorMap: Record<string, { bg: string; text: string; glow: string }> = {
    cyan: {
        bg: 'bg-accent-cyan/10',
        text: 'text-accent-cyan',
        glow: 'group-hover:shadow-glow-cyan'
    },
    purple: {
        bg: 'bg-accent-purple/10',
        text: 'text-accent-purple',
        glow: 'group-hover:shadow-glow-purple'
    },
    orange: {
        bg: 'bg-accent-orange/10',
        text: 'text-accent-orange',
        glow: 'group-hover:shadow-glow-orange'
    },
    green: {
        bg: 'bg-accent-green/10',
        text: 'text-accent-green',
        glow: 'group-hover:shadow-[0_0_20px_rgba(34,197,94,0.3)]'
    },
};

export function KPICard({ metric }: KPICardProps) {
    const colors = colorMap[metric.color] || colorMap.cyan;
    const TrendIcon = metric.changeType === 'increase'
        ? TrendingUp
        : metric.changeType === 'decrease'
            ? TrendingDown
            : Minus;

    const trendColor = metric.changeType === 'increase'
        ? 'text-accent-green'
        : metric.changeType === 'decrease'
            ? 'text-accent-red'
            : 'text-gray-400';

    return (
        <div className={`kpi-card group ${colors.glow} transition-shadow duration-300`}>
            {/* Icon */}
            <div className={`w-12 h-12 rounded-xl ${colors.bg} ${colors.text} flex items-center justify-center mb-4`}>
                {iconMap[metric.icon] || <GitPullRequest size={24} />}
            </div>

            {/* Label */}
            <p className="text-sm text-gray-400 mb-1">{metric.title}</p>

            {/* Value Row */}
            <div className="flex items-end justify-between">
                <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-white">{metric.value}</span>
                    {metric.unit && (
                        <span className="text-lg text-gray-400">{metric.unit}</span>
                    )}
                </div>

                {/* Trend Indicator */}
                <div className={`flex items-center gap-1 ${trendColor}`}>
                    <TrendIcon size={16} />
                    <span className="text-sm font-medium">
                        {metric.change > 0 ? '+' : ''}{metric.change}%
                    </span>
                </div>
            </div>

            {/* Sparkline */}
            <div className="mt-4 h-10 flex items-end gap-0.5">
                {metric.trend.map((value, index) => {
                    const maxValue = Math.max(...metric.trend);
                    const height = (value / maxValue) * 100;
                    return (
                        <div
                            key={index}
                            className={`flex-1 rounded-t ${colors.bg} transition-all duration-300 hover:opacity-80`}
                            style={{ height: `${height}%`, minHeight: '4px' }}
                        />
                    );
                })}
            </div>
        </div>
    );
}

interface KPIGridProps {
    metrics: KPIMetric[];
}

export function KPIGrid({ metrics }: KPIGridProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((metric) => (
                <KPICard key={metric.id} metric={metric} />
            ))}
        </div>
    );
}

export default KPICard;
