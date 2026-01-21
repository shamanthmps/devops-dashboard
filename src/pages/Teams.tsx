import { useState } from 'react';
import {
    Users,
    GitPullRequest,
    Clock,
    Rocket,
    TrendingUp,
    Mail,
    MoreHorizontal,
    Award,
    Star
} from 'lucide-react';
import type { Team, TeamMember } from '../types';

// Mock team data
const mockTeams: Team[] = [
    {
        id: '1',
        name: 'Platform Team',
        members: [
            { id: '1', name: 'Sarah Chen', avatar: '', email: 'sarah@company.com', role: 'Tech Lead', contributions: 156, reviewsCompleted: 89, prsOpened: 34 },
            { id: '2', name: 'Marcus Johnson', avatar: '', email: 'marcus@company.com', role: 'Senior Engineer', contributions: 124, reviewsCompleted: 67, prsOpened: 28 },
            { id: '3', name: 'Elena Rodriguez', avatar: '', email: 'elena@company.com', role: 'Engineer', contributions: 98, reviewsCompleted: 45, prsOpened: 22 },
            { id: '4', name: 'David Park', avatar: '', email: 'david@company.com', role: 'Engineer', contributions: 87, reviewsCompleted: 38, prsOpened: 19 },
        ],
        repositories: ['frontend-app', 'backend-api'],
        metrics: {
            activePRs: 12,
            avgReviewTime: 2.4,
            deploymentFrequency: 3.2,
            successRate: 94.2,
        }
    },
    {
        id: '2',
        name: 'DevOps Team',
        members: [
            { id: '5', name: 'Alex Kim', avatar: '', email: 'alex@company.com', role: 'DevOps Lead', contributions: 189, reviewsCompleted: 112, prsOpened: 41 },
            { id: '6', name: 'Jordan Smith', avatar: '', email: 'jordan@company.com', role: 'SRE', contributions: 145, reviewsCompleted: 78, prsOpened: 32 },
            { id: '7', name: 'Casey Brown', avatar: '', email: 'casey@company.com', role: 'DevOps Engineer', contributions: 112, reviewsCompleted: 56, prsOpened: 25 },
        ],
        repositories: ['data-pipeline', 'infra-config'],
        metrics: {
            activePRs: 8,
            avgReviewTime: 1.8,
            deploymentFrequency: 5.1,
            successRate: 97.5,
        }
    },
    {
        id: '3',
        name: 'Mobile Team',
        members: [
            { id: '8', name: 'Riley Taylor', avatar: '', email: 'riley@company.com', role: 'Mobile Lead', contributions: 134, reviewsCompleted: 71, prsOpened: 29 },
            { id: '9', name: 'Morgan Lee', avatar: '', email: 'morgan@company.com', role: 'iOS Developer', contributions: 98, reviewsCompleted: 48, prsOpened: 21 },
            { id: '10', name: 'Jamie Wilson', avatar: '', email: 'jamie@company.com', role: 'Android Developer', contributions: 92, reviewsCompleted: 44, prsOpened: 19 },
        ],
        repositories: ['mobile-app'],
        metrics: {
            activePRs: 6,
            avgReviewTime: 3.1,
            deploymentFrequency: 2.0,
            successRate: 91.8,
        }
    },
];

const gradientColors = [
    'from-accent-cyan to-accent-blue',
    'from-accent-purple to-accent-pink',
    'from-accent-orange to-accent-yellow',
    'from-accent-green to-accent-teal',
];

interface TeamCardProps {
    team: Team;
    index: number;
}

function TeamCard({ team, index }: TeamCardProps) {
    return (
        <div className="card card-hover p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradientColors[index % gradientColors.length]} flex items-center justify-center`}>
                        <Users size={24} className="text-white" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-white text-lg">{team.name}</h3>
                        <p className="text-sm text-gray-400">{team.members.length} members</p>
                    </div>
                </div>
                <button className="text-gray-400 hover:text-white transition-colors">
                    <MoreHorizontal size={20} />
                </button>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-dark-700/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <GitPullRequest size={14} />
                        <span className="text-xs">Active PRs</span>
                    </div>
                    <span className="text-xl font-bold text-white">{team.metrics.activePRs}</span>
                </div>
                <div className="bg-dark-700/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <Clock size={14} />
                        <span className="text-xs">Avg Review</span>
                    </div>
                    <span className="text-xl font-bold text-white">{team.metrics.avgReviewTime}h</span>
                </div>
                <div className="bg-dark-700/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <Rocket size={14} />
                        <span className="text-xs">Deploy/Day</span>
                    </div>
                    <span className="text-xl font-bold text-white">{team.metrics.deploymentFrequency}</span>
                </div>
                <div className="bg-dark-700/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-gray-400 mb-1">
                        <TrendingUp size={14} />
                        <span className="text-xs">Success Rate</span>
                    </div>
                    <span className="text-xl font-bold text-accent-green">{team.metrics.successRate}%</span>
                </div>
            </div>

            {/* Team Members */}
            <div className="space-y-2">
                <h4 className="text-sm text-gray-400 mb-2">Team Members</h4>
                <div className="flex -space-x-2">
                    {team.members.slice(0, 4).map((member, i) => (
                        <div
                            key={member.id}
                            className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradientColors[(i + index) % gradientColors.length]} flex items-center justify-center text-xs text-white font-medium border-2 border-dark-800`}
                            title={member.name}
                        >
                            {member.name.charAt(0)}
                        </div>
                    ))}
                    {team.members.length > 4 && (
                        <div className="w-8 h-8 rounded-full bg-dark-600 flex items-center justify-center text-xs text-gray-300 border-2 border-dark-800">
                            +{team.members.length - 4}
                        </div>
                    )}
                </div>
            </div>

            {/* Repositories */}
            <div className="mt-4 pt-4 border-t border-dark-600">
                <div className="flex flex-wrap gap-2">
                    {team.repositories.map((repo) => (
                        <span key={repo} className="text-xs bg-dark-600 text-gray-300 px-2 py-1 rounded">
                            {repo}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

interface MemberRowProps {
    member: TeamMember;
    rank: number;
}

function MemberRow({ member, rank }: MemberRowProps) {
    return (
        <div className="card p-4 flex items-center gap-4 hover:bg-dark-700/50 transition-colors">
            {/* Rank */}
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${rank === 1 ? 'bg-accent-yellow/20 text-accent-yellow' :
                    rank === 2 ? 'bg-gray-400/20 text-gray-300' :
                        rank === 3 ? 'bg-accent-orange/20 text-accent-orange' :
                            'bg-dark-600 text-gray-400'
                }`}>
                {rank <= 3 ? <Award size={16} /> : rank}
            </div>

            {/* Avatar */}
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradientColors[rank % gradientColors.length]} flex items-center justify-center text-white font-medium`}>
                {member.name.charAt(0)}
            </div>

            {/* Info */}
            <div className="flex-1">
                <div className="flex items-center gap-2">
                    <h4 className="font-medium text-white">{member.name}</h4>
                    {rank === 1 && <Star size={14} className="text-accent-yellow fill-accent-yellow" />}
                </div>
                <p className="text-sm text-gray-400">{member.role}</p>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                    <p className="text-white font-semibold">{member.contributions}</p>
                    <p className="text-xs text-gray-500">Contributions</p>
                </div>
                <div className="text-center">
                    <p className="text-white font-semibold">{member.reviewsCompleted}</p>
                    <p className="text-xs text-gray-500">Reviews</p>
                </div>
                <div className="text-center">
                    <p className="text-white font-semibold">{member.prsOpened}</p>
                    <p className="text-xs text-gray-500">PRs</p>
                </div>
            </div>

            {/* Contact */}
            <button className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-600 transition-all">
                <Mail size={18} />
            </button>
        </div>
    );
}

export function Teams() {
    const [view, setView] = useState<'teams' | 'leaderboard'>('teams');

    // Get all members sorted by contributions for leaderboard
    const allMembers = mockTeams
        .flatMap(t => t.members)
        .sort((a, b) => b.contributions - a.contributions);

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Page Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-2">Teams</h1>
                    <p className="text-gray-400">
                        Team performance metrics and member contributions.
                    </p>
                </div>
                <div className="flex items-center gap-2 bg-dark-700 rounded-lg p-1">
                    <button
                        onClick={() => setView('teams')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'teams' ? 'bg-accent-cyan text-dark-900' : 'text-gray-300 hover:text-white'
                            }`}
                    >
                        Teams
                    </button>
                    <button
                        onClick={() => setView('leaderboard')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'leaderboard' ? 'bg-accent-cyan text-dark-900' : 'text-gray-300 hover:text-white'
                            }`}
                    >
                        Leaderboard
                    </button>
                </div>
            </div>

            {view === 'teams' ? (
                /* Teams Grid */
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {mockTeams.map((team, index) => (
                        <TeamCard key={team.id} team={team} index={index} />
                    ))}
                </div>
            ) : (
                /* Leaderboard */
                <div className="space-y-3">
                    {allMembers.map((member, index) => (
                        <MemberRow key={member.id} member={member} rank={index + 1} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Teams;
