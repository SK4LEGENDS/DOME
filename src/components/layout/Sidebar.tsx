import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Server, 
  Zap, 
  ThermometerSnowflake, 
  Cpu, 
  TrendingUp, 
  Sparkles, 
  AlertTriangle, 
  FlaskConical, 
  Leaf, 
  FileText, 
  BrainCircuit, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  ChevronDown,
  Activity,
  Table
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

interface NavItem {
  name: string;
  path: string;
  icon: React.ElementType;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const location = useLocation();

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    Energy: true,
    'AI Intelligence': true,
    Simulation: true,
    Sustainability: true,
    Reports: true,
    'Machine Learning': true,
  });

  const toggleGroup = (title: string) => {
    setExpandedGroups(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const navGroups: NavGroup[] = [
    { title: 'Overview', items: [{ name: 'Overview', path: '/', icon: LayoutDashboard }] },
    { title: 'Infrastructure', items: [{ name: 'Infrastructure', path: '/infrastructure', icon: Server }] },
    { title: 'Database', items: [{ name: 'Data Table', path: '/tables', icon: Table }] },
    {
      title: 'Energy',
      items: [
        { name: 'Energy Analytics', path: '/energy', icon: Zap },
        { name: 'Thermal & Cooling', path: '/thermal', icon: ThermometerSnowflake },
        { name: 'Workloads', path: '/workloads', icon: Cpu },
      ],
    },
    {
      title: 'AI Intelligence',
      items: [
        { name: 'Predictions', path: '/predictions', icon: TrendingUp },
        { name: 'Optimization', path: '/optimization', icon: Sparkles },
        { name: 'Anomalies', path: '/anomalies', icon: AlertTriangle },
      ],
    },
    { title: 'Simulation', items: [{ name: 'Simulation Lab', path: '/simulation', icon: FlaskConical }] },
    { title: 'Sustainability', items: [{ name: 'Sustainability', path: '/sustainability', icon: Leaf }] },
    { title: 'Reports', items: [{ name: 'Reports', path: '/reports', icon: FileText }] },
    { title: 'Machine Learning', items: [{ name: 'ML Model Center', path: '/models', icon: BrainCircuit }] },
    { title: 'System', items: [{ name: 'Settings', path: '/settings', icon: Settings }] },
  ];

  return (
    <aside
      className={`h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 flex flex-col transition-all duration-300 z-30 select-none ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shrink-0 font-bold text-lg">
            <Activity className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="flex flex-col whitespace-nowrap overflow-hidden">
              <span className="font-extrabold text-sm text-slate-900 dark:text-white tracking-tight leading-none">DOME</span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold tracking-wide uppercase mt-1">Data-Center Optimization & Monitoring Engine</span>
            </div>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors hidden md:block"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-4">
        {navGroups.map((group) => {
          const isExpanded = expandedGroups[group.title] ?? true;
          const hasSingleItem = group.items.length === 1;

          if (hasSingleItem && (group.title === 'Overview' || group.title === 'Infrastructure' || group.title === 'Database' || group.title === 'Simulation' || group.title === 'Sustainability' || group.title === 'Reports' || group.title === 'Machine Learning' || group.title === 'System')) {
            const item = group.items[0];
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));

            return (
              <div key={group.title}>
                <NavLink
                  to={item.path}
                  className={({ isActive: linkActive }) =>
                    `flex items-center px-3 py-2 rounded-lg text-xs transition-all duration-150 relative ${
                      isActive || linkActive
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border-l-4 border-emerald-500 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
                    }`
                  }
                  title={collapsed ? item.name : undefined}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${collapsed ? 'mx-auto' : 'mr-3'} ${isActive ? 'text-emerald-500' : ''}`} />
                  {!collapsed && <span className="truncate">{item.name}</span>}
                </NavLink>
              </div>
            );
          }

          return (
            <div key={group.title} className="space-y-1">
              {!collapsed && (
                <button
                  onClick={() => toggleGroup(group.title)}
                  className="w-full flex items-center justify-between px-3 py-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider hover:text-slate-600 dark:hover:text-slate-300"
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      isExpanded ? 'transform rotate-0' : 'transform -rotate-90'
                    }`}
                  />
                </button>
              )}

              {(isExpanded || collapsed) && (
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));

                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive: linkActive }) =>
                          `flex items-center px-3 py-2 rounded-lg text-xs transition-all duration-150 relative ${
                            isActive || linkActive
                              ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border-l-4 border-emerald-500 shadow-sm'
                              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
                          }`
                        }
                        title={collapsed ? item.name : undefined}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${collapsed ? 'mx-auto' : 'mr-3'} ${isActive ? 'text-emerald-500' : ''}`} />
                        {!collapsed && <span className="truncate">{item.name}</span>}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer Status Badge */}
      {!collapsed && (
        <div className="p-3 m-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-700 dark:text-slate-300 text-[11px]">XGBoost v1.4 Engine</span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400">94.2% Prediction Accuracy</div>
        </div>
      )}
    </aside>
  );
};
