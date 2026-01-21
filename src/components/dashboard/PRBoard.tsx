import { MessageSquare, CheckCircle, User, GitBranch, MoreHorizontal } from 'lucide-react';
import type { PullRequest, PRStatus } from '../../types';
import { formatDistanceToNow } from '../../utils/dateUtils';

interface PRCardProps {
    pr: PullRequest;
}

const priorityStyles = {
    high: 'badge-priority-high',
    medium: 'badge-priority-medium',
    low: 'badge-priority-low',
};

export function PRCard({ pr }: PRCardProps) {
    return (
        <div className="bg-dark-700/50 rounded-lg p-4 border border-dark-600 hover:border-dark-500 transition-all duration-200 cursor-pointer group">
            {/* Header Row */}
            <div className="flex items-start justify-between mb-3">
                <span className={`badge text-xs ${priorityStyles[pr.priority]}`}>
                    {pr.priority.toUpperCase()}
                </span>
                <button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-white transition-all">
                    <MoreHorizontal size={16} />
                </button>
            </div>

            {/* Title */}
            <h4 className="text-sm font-medium text-white mb-2 line-clamp-2 group-hover:text-accent-cyan transition-colors">
                {pr.title}
            </h4>

            {/* Repository */}
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
                <GitBranch size={12} />
                <span>{pr.repository}</span>
            </div>

            {/* Author Row */}
            <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center text-xs text-white">
                    {pr.author.name.charAt(0)}
                </div>
                <span className="text-xs text-gray-300">{pr.author.name}</span>
            </div>

            {/* Footer Row */}
            <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{formatDistanceToNow(pr.updatedAt)}</span>
                <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                        <MessageSquare size={12} />
                        {pr.comments}
                    </span>
                    <span className="flex items-center gap-1">
                        <CheckCircle size={12} className={pr.approvals > 0 ? 'text-accent-green' : ''} />
                        {pr.approvals}
                    </span>
                </div>
            </div>
        </div>
    );
}

interface KanbanColumnProps {
    title: string;
    status: PRStatus;
    prs: PullRequest[];
    count: number;
    color: string;
}

const columnColors: Record<PRStatus, { border: string; dot: string }> = {
    'incoming': { border: 'border-t-accent-cyan', dot: 'bg-accent-cyan' },
    'in-progress': { border: 'border-t-accent-orange', dot: 'bg-accent-orange' },
    'review': { border: 'border-t-accent-purple', dot: 'bg-accent-purple' },
    'merged': { border: 'border-t-accent-green', dot: 'bg-accent-green' },
};

export function KanbanColumn({ title, status, prs, count }: KanbanColumnProps) {
    const colors = columnColors[status];

    return (
        <div className={`kanban-column border-t-2 ${colors.border}`}>
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${colors.dot}`} />
                    <h3 className="font-medium text-white">{title}</h3>
                </div>
                <span className="text-xs bg-dark-600 text-gray-300 px-2 py-0.5 rounded-full">
                    {count}
                </span>
            </div>

            {/* Cards */}
            <div className="space-y-3">
                {prs.map((pr) => (
                    <PRCard key={pr.id} pr={pr} />
                ))}
            </div>

            {/* Add PR Button */}
            <button className="w-full mt-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-dark-600 rounded-lg border border-dashed border-dark-500 transition-all duration-200">
                + Add PR
            </button>
        </div>
    );
}

interface PRBoardProps {
    pullRequests: PullRequest[];
}

export function PRBoard({ pullRequests }: PRBoardProps) {
    const columns: { title: string; status: PRStatus }[] = [
        { title: 'Incoming', status: 'incoming' },
        { title: 'In Progress', status: 'in-progress' },
        { title: 'Review', status: 'review' },
        { title: 'Merged', status: 'merged' },
    ];

    const getPRsByStatus = (status: PRStatus) =>
        pullRequests.filter((pr) => pr.status === status);

    return (
        <div className="card p-4">
            {/* Board Header */}
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Pull Request Workflow</h2>
                <button className="btn-secondary text-xs">View All</button>
            </div>

            {/* Kanban Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto">
                {columns.map((column) => {
                    const prs = getPRsByStatus(column.status);
                    return (
                        <KanbanColumn
                            key={column.status}
                            title={column.title}
                            status={column.status}
                            prs={prs.slice(0, 3)} // Show max 3 per column
                            count={prs.length}
                            color={column.status}
                        />
                    );
                })}
            </div>
        </div>
    );
}

export default PRBoard;
