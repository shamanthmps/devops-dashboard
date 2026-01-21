import { useState } from 'react';
import {
    CheckCircle2,
    XCircle,
    Clock,
    Play,
    Pause,
    RotateCcw,
    GitBranch,
    User,
    ChevronRight,
    Filter
} from 'lucide-react';
import type { Pipeline, PipelineStatus } from '../types';

// Mock pipeline data
const mockPipelines: Pipeline[] = [
    {
        id: '1',
        name: 'Build & Deploy Frontend',
        repository: 'frontend-app',
        branch: 'main',
        status: 'success',
        triggeredBy: { id: '1', name: 'Sarah Chen', avatar: '' },
        triggeredAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        duration: 245000,
        stages: [
            { id: '1', name: 'Build', status: 'success', duration: 120000 },
            { id: '2', name: 'Test', status: 'success', duration: 80000 },
            { id: '3', name: 'Deploy', status: 'success', duration: 45000 },
        ]
    },
    {
        id: '2',
        name: 'API Integration Tests',
        repository: 'backend-api',
        branch: 'feature/auth-v2',
        status: 'running',
        triggeredBy: { id: '2', name: 'Marcus Johnson', avatar: '' },
        triggeredAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
        stages: [
            { id: '1', name: 'Build', status: 'success', duration: 95000 },
            { id: '2', name: 'Unit Tests', status: 'success', duration: 120000 },
            { id: '3', name: 'Integration', status: 'running' },
            { id: '4', name: 'Deploy Staging', status: 'pending' },
        ]
    },
    {
        id: '3',
        name: 'Mobile App Build',
        repository: 'mobile-app',
        branch: 'release/2.5',
        status: 'failed',
        triggeredBy: { id: '3', name: 'Elena Rodriguez', avatar: '' },
        triggeredAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        duration: 180000,
        stages: [
            { id: '1', name: 'Install', status: 'success', duration: 30000 },
            { id: '2', name: 'Build iOS', status: 'success', duration: 90000 },
            { id: '3', name: 'Build Android', status: 'failed', duration: 60000 },
        ]
    },
    {
        id: '4',
        name: 'Data Pipeline Sync',
        repository: 'data-pipeline',
        branch: 'main',
        status: 'success',
        triggeredBy: { id: '4', name: 'DevOps Bot', avatar: '' },
        triggeredAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
        duration: 320000,
        stages: [
            { id: '1', name: 'Extract', status: 'success', duration: 100000 },
            { id: '2', name: 'Transform', status: 'success', duration: 150000 },
            { id: '3', name: 'Load', status: 'success', duration: 70000 },
        ]
    },
    {
        id: '5',
        name: 'Security Scan',
        repository: 'backend-api',
        branch: 'main',
        status: 'pending',
        triggeredBy: { id: '1', name: 'Sarah Chen', avatar: '' },
        triggeredAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
        stages: [
            { id: '1', name: 'SAST', status: 'pending' },
            { id: '2', name: 'DAST', status: 'pending' },
            { id: '3', name: 'Dependency Check', status: 'pending' },
        ]
    },
];

const statusConfig: Record<PipelineStatus, { icon: React.ReactNode; color: string; bg: string }> = {
    running: {
        icon: <Play size={14} className="animate-pulse" />,
        color: 'text-accent-cyan',
        bg: 'bg-accent-cyan/20'
    },
    success: {
        icon: <CheckCircle2 size={14} />,
        color: 'text-accent-green',
        bg: 'bg-accent-green/20'
    },
    failed: {
        icon: <XCircle size={14} />,
        color: 'text-accent-red',
        bg: 'bg-accent-red/20'
    },
    pending: {
        icon: <Clock size={14} />,
        color: 'text-gray-400',
        bg: 'bg-gray-500/20'
    },
    cancelled: {
        icon: <Pause size={14} />,
        color: 'text-gray-500',
        bg: 'bg-gray-600/20'
    },
};

function formatDuration(ms?: number): string {
    if (!ms) return '--';
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    if (minutes > 0) {
        return `${minutes}m ${seconds % 60}s`;
    }
    return `${seconds}s`;
}

interface PipelineRowProps {
    pipeline: Pipeline;
}

function PipelineRow({ pipeline }: PipelineRowProps) {
    const [expanded, setExpanded] = useState(false);
    const status = statusConfig[pipeline.status];

    return (
        <div className="card mb-3 overflow-hidden">
            {/* Main Row */}
            <div
                className="p-4 flex items-center gap-4 cursor-pointer hover:bg-dark-700/50 transition-colors"
                onClick={() => setExpanded(!expanded)}
            >
                {/* Status Icon */}
                <div className={`w-8 h-8 rounded-lg ${status.bg} ${status.color} flex items-center justify-center`}>
                    {status.icon}
                </div>

                {/* Pipeline Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-white truncate">{pipeline.name}</h3>
                        <span className={`badge text-xs ${status.bg} ${status.color}`}>
                            {pipeline.status}
                        </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                            <GitBranch size={12} />
                            {pipeline.repository} / {pipeline.branch}
                        </span>
                        <span className="flex items-center gap-1">
                            <User size={12} />
                            {pipeline.triggeredBy.name}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {formatDuration(pipeline.duration)}
                        </span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    {pipeline.status === 'failed' && (
                        <button className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-600 transition-all">
                            <RotateCcw size={16} />
                        </button>
                    )}
                    <ChevronRight
                        size={20}
                        className={`text-gray-400 transition-transform ${expanded ? 'rotate-90' : ''}`}
                    />
                </div>
            </div>

            {/* Expanded Stages */}
            {expanded && (
                <div className="px-4 pb-4 pt-2 border-t border-dark-600">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                        {pipeline.stages.map((stage, index) => {
                            const stageStatus = statusConfig[stage.status];
                            return (
                                <div key={stage.id} className="flex items-center">
                                    <div className={`px-4 py-2 rounded-lg ${stageStatus.bg} ${stageStatus.color} flex items-center gap-2 whitespace-nowrap`}>
                                        {stageStatus.icon}
                                        <span className="text-sm font-medium">{stage.name}</span>
                                        {stage.duration && (
                                            <span className="text-xs opacity-70">{formatDuration(stage.duration)}</span>
                                        )}
                                    </div>
                                    {index < pipeline.stages.length - 1 && (
                                        <div className="w-8 h-0.5 bg-dark-500 mx-1" />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

export function Pipelines() {
    const [filter, setFilter] = useState<PipelineStatus | 'all'>('all');

    const filteredPipelines = filter === 'all'
        ? mockPipelines
        : mockPipelines.filter(p => p.status === filter);

    const statusCounts = {
        all: mockPipelines.length,
        running: mockPipelines.filter(p => p.status === 'running').length,
        success: mockPipelines.filter(p => p.status === 'success').length,
        failed: mockPipelines.filter(p => p.status === 'failed').length,
        pending: mockPipelines.filter(p => p.status === 'pending').length,
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-2">Pipelines</h1>
                <p className="text-gray-400">
                    Monitor and manage your CI/CD pipelines across all repositories.
                </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
                <Filter size={16} className="text-gray-400 mr-2" />
                {(['all', 'running', 'success', 'failed', 'pending'] as const).map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`
              px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${filter === status
                                ? 'bg-accent-cyan text-dark-900'
                                : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                            }
            `}
                    >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                        <span className="ml-2 opacity-70">({statusCounts[status]})</span>
                    </button>
                ))}
            </div>

            {/* Pipeline List */}
            <div>
                {filteredPipelines.map((pipeline) => (
                    <PipelineRow key={pipeline.id} pipeline={pipeline} />
                ))}
            </div>

            {filteredPipelines.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                    No pipelines found with the selected filter.
                </div>
            )}
        </div>
    );
}

export default Pipelines;
