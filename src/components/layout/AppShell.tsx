import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { EnergyAiPanel } from '../ai/EnergyAiPanel';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="h-screen w-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex overflow-hidden font-sans">
      {/* Left Sidebar Navigation */}
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />

      {/* Center + Right Container */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header */}
        <Header />

        {/* Workspace Layout: Main Content + Persistent Energy AI Panel */}
        <div className="flex-1 flex overflow-hidden relative">
          {/* Main Route Content */}
          <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-slate-50 dark:bg-slate-950 bg-grid-pattern transition-all duration-300 ease-in-out">
            {children}
          </main>

          {/* Collapsible Energy AI Panel */}
          <EnergyAiPanel />
        </div>
      </div>
    </div>
  );
};
