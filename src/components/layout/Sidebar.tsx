import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    BarChart3,
    GitBranch,
    Users,
    Settings,
    Zap,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import { useState } from 'react';

interface NavItem {
    path: string;
    label: string;
    icon: React.ReactNode;
}

const navItems: NavItem[] = [
    { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { path: '/analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
    { path: '/pipelines', label: 'Pipelines', icon: <GitBranch size={20} /> },
    { path: '/teams', label: 'Teams', icon: <Users size={20} /> },
];

export function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside
            className={`
        fixed left-0 top-0 h-full bg-dark-800 border-r border-dark-600
        flex flex-col transition-all duration-300 ease-in-out z-50
        ${collapsed ? 'w-16' : 'w-64'}
      `}
        >
            {/* Logo Section */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-dark-600">
                <div className={`flex items-center gap-3 ${collapsed ? 'justify-center w-full' : ''}`}>
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center">
                        <Zap size={18} className="text-white" />
                    </div>
                    {!collapsed && (
                        <span className="font-semibold text-lg text-white tracking-tight">
                            DevOps <span className="text-accent-cyan">Optima</span>
                        </span>
                    )}
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-lg
              transition-all duration-200 group relative
              ${isActive
                                ? 'bg-gradient-to-r from-accent-cyan/20 to-transparent text-accent-cyan'
                                : 'text-gray-400 hover:bg-dark-700 hover:text-gray-100'
                            }
              ${collapsed ? 'justify-center' : ''}
            `}
                    >
                        {({ isActive }) => (
                            <>
                                {/* Active indicator bar */}
                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-accent-cyan rounded-r-full" />
                                )}

                                <span className={`${isActive ? 'text-accent-cyan' : ''}`}>
                                    {item.icon}
                                </span>

                                {!collapsed && (
                                    <span className="font-medium text-sm">{item.label}</span>
                                )}

                                {/* Tooltip for collapsed state */}
                                {collapsed && (
                                    <div className="
                    absolute left-full ml-2 px-2 py-1 bg-dark-700 text-white text-sm
                    rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible
                    transition-all duration-200 whitespace-nowrap z-50
                  ">
                                        {item.label}
                                    </div>
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom Section */}
            <div className="border-t border-dark-600 p-3 space-y-1">
                <NavLink
                    to="/settings"
                    className={({ isActive }) => `
            flex items-center gap-3 px-3 py-2.5 rounded-lg
            transition-all duration-200
            ${isActive
                            ? 'bg-dark-700 text-accent-cyan'
                            : 'text-gray-400 hover:bg-dark-700 hover:text-gray-100'
                        }
            ${collapsed ? 'justify-center' : ''}
          `}
                >
                    <Settings size={20} />
                    {!collapsed && <span className="font-medium text-sm">Settings</span>}
                </NavLink>

                {/* Collapse Toggle */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className={`
            flex items-center gap-3 px-3 py-2.5 rounded-lg w-full
            text-gray-400 hover:bg-dark-700 hover:text-gray-100
            transition-all duration-200
            ${collapsed ? 'justify-center' : ''}
          `}
                >
                    {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                    {!collapsed && <span className="font-medium text-sm">Collapse</span>}
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
