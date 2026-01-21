import { useState } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Legend
} from 'recharts';
import { Calendar, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

// Mock data for charts
const deploymentData = [
    { name: 'Mon', deployments: 12, success: 11, failed: 1 },
    { name: 'Tue', deployments: 18, success: 16, failed: 2 },
    { name: 'Wed', deployments: 15, success: 15, failed: 0 },
    { name: 'Thu', deployments: 22, success: 20, failed: 2 },
    { name: 'Fri', deployments: 28, success: 26, failed: 2 },
    { name: 'Sat', deployments: 8, success: 8, failed: 0 },
    { name: 'Sun', deployments: 5, success: 5, failed: 0 },
];

const prTrendData = [
    { date: 'Week 1', opened: 24, merged: 20, closed: 2 },
    { date: 'Week 2', opened: 32, merged: 28, closed: 3 },
    { date: 'Week 3', opened: 28, merged: 30, closed: 1 },
    { date: 'Week 4', opened: 35, merged: 32, closed: 2 },
];

const codeQualityData = [
    { name: 'A Grade', value: 45, color: '#22c55e' },
    { name: 'B Grade', value: 30, color: '#3b82f6' },
    { name: 'C Grade', value: 15, color: '#f59e0b' },
    { name: 'D Grade', value: 10, color: '#ef4444' },
];

const reviewTimeData = [
    { hour: '0-2h', count: 45 },
    { hour: '2-4h', count: 32 },
    { hour: '4-8h', count: 28 },
    { hour: '8-24h', count: 18 },
    { hour: '24h+', count: 12 },
];

const cycleTimeData = [
    { week: 'W1', time: 48 },
    { week: 'W2', time: 42 },
    { week: 'W3', time: 38 },
    { week: 'W4', time: 35 },
    { week: 'W5', time: 32 },
    { week: 'W6', time: 30 },
    { week: 'W7', time: 28 },
];

interface StatCardProps {
    title: string;
    value: string;
    change: number;
    changeLabel: string;
}

function StatCard({ title, value, change, changeLabel }: StatCardProps) {
    const isPositive = change >= 0;
    return (
        <div className="card p-4">
            <p className="text-sm text-gray-400 mb-1">{title}</p>
            <div className="flex items-end justify-between">
                <span className="text-2xl font-bold text-white">{value}</span>
                <div className={`flex items-center gap-1 text-sm ${isPositive ? 'text-accent-green' : 'text-accent-red'}`}>
                    {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    <span>{Math.abs(change)}% {changeLabel}</span>
                </div>
            </div>
        </div>
    );
}

export function Analytics() {
    const [timeRange, setTimeRange] = useState('7d');

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Page Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-2">Analytics</h1>
                    <p className="text-gray-400">
                        Deep dive into your DevOps metrics and performance trends.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-gray-400" />
                    <select
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                        className="select"
                    >
                        <option value="7d">Last 7 Days</option>
                        <option value="14d">Last 14 Days</option>
                        <option value="30d">Last 30 Days</option>
                        <option value="90d">Last 90 Days</option>
                    </select>
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Total Deployments" value="108" change={12} changeLabel="vs last week" />
                <StatCard title="Success Rate" value="95.2%" change={3} changeLabel="vs last week" />
                <StatCard title="Avg Cycle Time" value="28h" change={-15} changeLabel="faster" />
                <StatCard title="Code Coverage" value="82%" change={5} changeLabel="vs last week" />
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Deployment Trend */}
                <div className="card p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Deployment Trend</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={deploymentData}>
                            <defs>
                                <linearGradient id="colorDeployments" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#2d3548" />
                            <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                            <YAxis stroke="#6b7280" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1a1f2e',
                                    border: '1px solid #2d3548',
                                    borderRadius: '8px',
                                    color: '#fff'
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="deployments"
                                stroke="#00d4ff"
                                fillOpacity={1}
                                fill="url(#colorDeployments)"
                                strokeWidth={2}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* PR Trend */}
                <div className="card p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Pull Request Trend</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={prTrendData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#2d3548" />
                            <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                            <YAxis stroke="#6b7280" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1a1f2e',
                                    border: '1px solid #2d3548',
                                    borderRadius: '8px',
                                    color: '#fff'
                                }}
                            />
                            <Legend />
                            <Bar dataKey="opened" fill="#a855f7" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="merged" fill="#22c55e" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="closed" fill="#6b7280" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Code Quality Distribution */}
                <div className="card p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Code Quality Distribution</h3>
                    <ResponsiveContainer width="100%" height={240}>
                        <PieChart>
                            <Pie
                                data={codeQualityData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                paddingAngle={2}
                                dataKey="value"
                            >
                                {codeQualityData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1a1f2e',
                                    border: '1px solid #2d3548',
                                    borderRadius: '8px',
                                    color: '#fff'
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="flex flex-wrap justify-center gap-4 mt-4">
                        {codeQualityData.map((item) => (
                            <div key={item.name} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                <span className="text-xs text-gray-400">{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Review Time Distribution */}
                <div className="card p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Review Time Distribution</h3>
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={reviewTimeData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#2d3548" horizontal={false} />
                            <XAxis type="number" stroke="#6b7280" fontSize={12} />
                            <YAxis dataKey="hour" type="category" stroke="#6b7280" fontSize={12} width={50} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1a1f2e',
                                    border: '1px solid #2d3548',
                                    borderRadius: '8px',
                                    color: '#fff'
                                }}
                            />
                            <Bar dataKey="count" fill="#f97316" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Cycle Time Trend */}
                <div className="card p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Cycle Time Trend</h3>
                    <ResponsiveContainer width="100%" height={240}>
                        <LineChart data={cycleTimeData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#2d3548" />
                            <XAxis dataKey="week" stroke="#6b7280" fontSize={12} />
                            <YAxis stroke="#6b7280" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1a1f2e',
                                    border: '1px solid #2d3548',
                                    borderRadius: '8px',
                                    color: '#fff'
                                }}
                                formatter={(value) => [`${value}h`, 'Cycle Time']}
                            />
                            <Line
                                type="monotone"
                                dataKey="time"
                                stroke="#22c55e"
                                strokeWidth={2}
                                dot={{ fill: '#22c55e', strokeWidth: 2 }}
                                activeDot={{ r: 6, fill: '#22c55e' }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                    <div className="flex items-center justify-center gap-2 mt-4 text-accent-green">
                        <TrendingUp size={16} />
                        <span className="text-sm">Improving by 15% weekly</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Analytics;
