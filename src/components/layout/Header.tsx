import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  Building2, 
  Bell, 
  Moon, 
  Sun, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle,
  ChevronDown,
  X,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export const Header: React.FC = () => {
  const location = useLocation();
  const { 
    dataCenters, 
    selectedDc, 
    setSelectedDc, 
    theme, 
    toggleTheme, 
    notifications, 
    unreadNotificationCount, 
    markNotificationRead,
    markAllNotificationsRead,
    lastSyncTime,
    refreshDataSync
  } = useApp();

  const [showDcDropdown, setShowDcDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const isMumbai = selectedDc.id === 'dc-2';

  const getPageTitle = (pathname: string): { title: string; category?: string } => {
    if (pathname === '/') return { title: 'Overview', category: 'Operational Dashboard' };
    if (pathname === '/infrastructure') return { title: 'Infrastructure', category: 'Data Center Topology' };
    if (pathname.startsWith('/infrastructure/racks/')) {
      const rackId = pathname.split('/').pop()?.toUpperCase() || 'Detail';
      return { title: `Rack ${rackId} Telemetry`, category: 'Infrastructure / Racks' };
    }
    if (pathname === '/energy') return { title: 'Energy Analytics', category: 'Power & Consumption' };
    if (pathname === '/thermal') return { title: 'Thermal & Cooling', category: 'Cooling Intelligence' };
    if (pathname === '/workloads') return { title: 'Workloads', category: 'Compute & Placement' };
    if (pathname.startsWith('/workloads/')) {
      const jobId = pathname.split('/').pop()?.toUpperCase() || 'Detail';
      return { title: `Workload ${jobId}`, category: 'Workloads / Active Jobs' };
    }
    if (pathname === '/predictions') return { title: 'Predictions', category: 'AI Intelligence' };
    if (pathname === '/optimization') return { title: 'AI Optimization Center', category: 'AI Intelligence' };
    if (pathname === '/anomalies') return { title: 'Anomalies', category: 'AI Intelligence' };
    if (pathname.startsWith('/anomalies/')) {
      const anomalyId = pathname.split('/').pop()?.toUpperCase() || 'Detail';
      return { title: `Anomaly ${anomalyId}`, category: 'Anomalies / Incident' };
    }
    if (pathname === '/simulation') return { title: 'Simulation Lab', category: 'What-If Scenarios' };
    if (pathname === '/sustainability') return { title: 'Sustainability', category: 'ESG & Efficiency' };
    if (pathname === '/reports') return { title: 'Reports Catalog', category: 'Facility Reports' };
    if (pathname === '/models') return { title: 'ML Model Center', category: 'Machine Learning' };
    if (pathname.startsWith('/models/')) {
      const modelId = pathname.split('/').pop() || 'Detail';
      return { title: `Model ${modelId}`, category: 'ML Model Center' };
    }
    if (pathname === '/settings') return { title: 'Settings', category: 'System Configuration' };
    return { title: 'Operational Platform', category: 'Data Center' };
  };

  const { title, category } = getPageTitle(location.pathname);

  return (
    <header className="h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 px-4 md:px-6 flex items-center justify-between z-20 shrink-0 select-none">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col">
        <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
          <span>Data Center OS</span>
          <span>/</span>
          <span className={isMumbai ? 'text-rose-600 dark:text-rose-400 font-bold' : 'text-emerald-600 dark:text-emerald-400 font-semibold'}>{category}</span>
        </div>
        <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white flex items-center space-x-2">
          <span>{title}</span>
          {isMumbai && (
            <span className="text-[10px] px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-800 font-bold animate-pulse">
              MUMBAI RED ALERT
            </span>
          )}
        </h1>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3 md:space-x-4">
        {/* Data Center Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDcDropdown(!showDcDropdown)}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
              isMumbai
                ? 'bg-rose-50 dark:bg-rose-950/80 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300'
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
            }`}
          >
            <Building2 className={`w-4 h-4 ${isMumbai ? 'text-rose-500' : 'text-emerald-500'}`} />
            <span className="hidden sm:inline font-bold">{selectedDc.name}</span>
            <span className="sm:hidden font-bold">{selectedDc.id.toUpperCase()}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showDcDropdown && (
            <div className="absolute right-0 mt-2 w-64 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl py-2 z-50">
              <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 border-b border-slate-200 dark:border-slate-800">
                Select Facility (SQLite Database)
              </div>
              {dataCenters.map((dc) => {
                const dcIsMumbai = dc.id === 'dc-2';
                const isSelected = selectedDc.id === dc.id;

                return (
                  <button
                    key={dc.id}
                    onClick={() => {
                      setSelectedDc(dc);
                      setShowDcDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
                      isSelected
                        ? dcIsMumbai
                          ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 font-bold border-l-2 border-rose-500'
                          : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 font-semibold border-l-2 border-emerald-500'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="font-bold flex items-center space-x-1">
                        <span>{dc.name}</span>
                        {dcIsMumbai && <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping inline-block" />}
                      </div>
                      <div className="text-[10px] text-slate-400">{dc.location}</div>
                    </div>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold border ${
                      dcIsMumbai
                        ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 border-rose-300 dark:border-rose-800'
                        : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800'
                    }`}>
                      {dc.activeRacks}/{dc.totalRacks} Racks
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* System Health Badge */}
        <div className={`hidden lg:flex items-center space-x-2 px-2.5 py-1 rounded-full border text-xs font-bold ${
          isMumbai
            ? 'bg-rose-100 dark:bg-rose-950/80 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400'
            : 'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400'
        }`}>
          {isMumbai ? (
            <>
              <AlertTriangle className="w-3.5 h-3.5 text-rose-500 animate-bounce" />
              <span>CRITICAL THERMAL STRESS</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 animate-pulse" />
              <span>Operational</span>
            </>
          )}
        </div>

        {/* Sync Timer Button */}
        <button
          onClick={refreshDataSync}
          title="Refresh Data Telemetry"
          className="hidden md:flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
        >
          <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
          <span>SQLite Sync {lastSyncTime}</span>
        </button>

        {/* Notifications Icon & Drawer Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping" />
            )}
            {unreadNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                {unreadNotificationCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl z-50 overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bell className="w-4 h-4 text-emerald-500" />
                  <span className="font-semibold text-xs text-slate-900 dark:text-white">Operational Alerts</span>
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300">
                    {unreadNotificationCount} unread
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={markAllNotificationsRead}
                    className="text-[10px] text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    Mark all read
                  </button>
                  <button onClick={() => setShowNotifications(false)}>
                    <X className="w-4 h-4 text-slate-400 hover:text-slate-700 dark:hover:text-white" />
                  </button>
                </div>
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-200 dark:divide-slate-800">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`p-3 text-xs hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors ${
                      !n.read ? 'bg-slate-100/50 dark:bg-slate-850/60 font-medium' : 'opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`font-semibold ${
                        n.type === 'Thermal warning' ? 'text-amber-500' :
                        n.type === 'New anomaly' ? 'text-red-500' :
                        n.type === 'Optimization available' ? 'text-purple-500' : 'text-emerald-500'
                      }`}>
                        {n.title}
                      </span>
                      <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed mb-2">{n.message}</p>
                    {n.link && (
                      <Link
                        to={n.link}
                        onClick={() => setShowNotifications(false)}
                        className="inline-flex items-center space-x-1 text-[10px] text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
                      >
                        <span>Investigate Entity</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
        </button>

        {/* User Profile Avatar */}
        <div className="flex items-center space-x-2 pl-2 border-l border-slate-200 dark:border-slate-800">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-bold text-xs flex items-center justify-center ring-2 ring-emerald-500/30">
            OP
          </div>
          <div className="hidden xl:block text-left text-xs">
            <div className="font-semibold text-slate-800 dark:text-slate-200">Site Reliability Eng.</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">admin@datacenter.ai</div>
          </div>
        </div>
      </div>
    </header>
  );
};
