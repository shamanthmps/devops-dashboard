import {
    GitMerge,
    Rocket,
    XCircle,
    GitCommit,
    CheckCircle,
    GitPullRequest,
    Eye
} from 'lucide-react';
import type { Activity, ActivityType } from '../../types';
import { formatDistanceToNow } from '../../utils/dateUtils';

interface ActivityItemProps {
    activity: Activity;
}

const activityConfig: Record<ActivityType, { icon: React.ReactNode; color: string }> = {
    'pr_merged': {
        icon: <GitMerge size={16} />,
        color: 'text-accent-purple bg-accent-purple/20'
    },
    'pr_opened': {
        icon: <GitPullRequest size={16} />,
        color: 'text-accent-cyan bg-accent-cyan/20'
    },
    'pr_approved': {
        icon: <CheckCircle size={16} />,
        color: 'text-accent-green bg-accent-green/20'
    },
    'deployment_completed': {
        icon: <Rocket size={16} />,
        color: 'text-accent-green bg-accent-green/20'
    },
    'deployment_failed': {
        icon: <XCircle size={16} />,
        color: 'text-accent-red bg-accent-red/20'
    },
    'pipeline_failed': {
        icon: <XCircle size={16} />,
        color: 'text-accent-red bg-accent-red/20'
    },
    'pipeline_success': {
        icon: <CheckCircle size={16} />,
        color: 'text-accent-green bg-accent-green/20'
    },
    'code_pushed': {
        icon: <GitCommit size={16} />,
        color: 'text-accent-blue bg-accent-blue/20'
    },
    'review_requested': {
        icon: <Eye size={16} />,
        color: 'text-accent-orange bg-accent-orange/20'
    },
};

export function ActivityItem({ activity }: ActivityItemProps) {
    const config = activityConfig[activity.type];

    return (
        <div className="activity-item group animate-fade-in">
            {/* Icon */}
            <div className={`w-8 h-8 rounded-lg ${config.color} flex items-center justify-center flex-shrink-0`}>
                {config.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-medium text-white">{activity.author.name}</span>
                    <span className="text-xs text-gray-500">{formatDistanceToNow(activity.timestamp)}</span>
                </div>
                <p className="text-sm text-gray-400 line-clamp-2">
                    {activity.description}
                </p>
                {activity.repository && (
                    <span className="inline-block mt-1 text-xs text-accent-cyan">
                        {activity.repository}
                    </span>
                )}
            </div>
        </div>
    );
}

interface ActivityFeedProps {
    activities: Activity[];
    maxItems?: number;
}

export function ActivityFeed({ activities, maxItems = 10 }: ActivityFeedProps) {
    const displayedActivities = activities.slice(0, maxItems);

    return (
        <div className="card p-4 h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Live Activity</h2>
                <div className="live-indicator">
                    <span>Live</span>
                </div>
            </div>

            {/* Activity List */}
            <div className="flex-1 overflow-y-auto space-y-1 -mx-1 px-1 custom-scrollbar">
                {displayedActivities.map((activity) => (
                    <ActivityItem key={activity.id} activity={activity} />
                ))}
            </div>

            {/* View All Link */}
            <button className="mt-4 w-full py-2 text-sm text-gray-400 hover:text-white hover:bg-dark-700 rounded-lg transition-all duration-200">
                View All Activity
            </button>
        </div>
    );
}

export default ActivityFeed;
