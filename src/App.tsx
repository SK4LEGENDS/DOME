import React, { Component, ErrorInfo, ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { AppProvider } from './contexts/AppContext';
import { AiProvider } from './contexts/AiContext';
import { AppShell } from './components/layout/AppShell';

import { OverviewPage } from './pages/Overview/OverviewPage';
import { InfrastructurePage } from './pages/Infrastructure/InfrastructurePage';
import { RackDetailPage } from './pages/RackDetail/RackDetailPage';
import { EnergyAnalyticsPage } from './pages/EnergyAnalytics/EnergyAnalyticsPage';
import { ThermalCoolingPage } from './pages/ThermalCooling/ThermalCoolingPage';
import { WorkloadsPage } from './pages/Workloads/WorkloadsPage';
import { WorkloadDetailPage } from './pages/WorkloadDetail/WorkloadDetailPage';
import { PredictionsPage } from './pages/Predictions/PredictionsPage';
import { OptimizationPage } from './pages/Optimization/OptimizationPage';
import { AnomaliesPage } from './pages/Anomalies/AnomaliesPage';
import { AnomalyDetailPage } from './pages/Anomalies/AnomalyDetailPage';
import { SimulationPage } from './pages/Simulation/SimulationPage';
import { SustainabilityPage } from './pages/Sustainability/SustainabilityPage';
import { ReportsPage } from './pages/Reports/ReportsPage';
import { ModelCenterPage } from './pages/ModelCenter/ModelCenterPage';
import { ModelDetailPage } from './pages/ModelCenter/ModelDetailPage';
import { SettingsPage } from './pages/Settings/SettingsPage';
import { DataTablesPage } from './pages/DataTables/DataTablesPage';
import { PresentationMode } from './components/presentation/PresentationMode';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught React Error:', error, errorInfo);
  }

  public render() {
    if (self && this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 select-none font-sans">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center mx-auto text-xl font-bold font-mono">
              ⚡
            </div>
            <h1 className="text-lg font-bold text-white uppercase tracking-wider">Data Center OS Telemetry Recovery</h1>
            <p className="text-xs text-slate-400 leading-relaxed">
              The operational dashboard encountered a transient telemetry rendering sync issue.
            </p>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-left font-mono text-[11px] text-slate-400 max-h-32 overflow-y-auto">
              {this.state.error?.message || 'Component State Exception'}
            </div>
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.href = '/';
              }}
              className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
            >
              Reload Operational Dashboard
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
    },
  },
});

const NotFoundPage: React.FC = () => (
  <div className="p-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4 shadow-sm">
    <div className="text-4xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">404</div>
    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Route Not Found</h2>
    <p className="text-xs text-slate-500 dark:text-slate-400">The operational entity or route you are looking for does not exist.</p>
    <Link to="/" className="inline-block px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors">
      Return to Overview
    </Link>
  </div>
);

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AppProvider>
          <AiProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/presentation" element={<PresentationMode />} />
                <Route path="*" element={
                  <AppShell>
                    <Routes>
                      <Route path="/" element={<OverviewPage />} />
                      <Route path="/infrastructure" element={<InfrastructurePage />} />
                      <Route path="/infrastructure/racks/:rackId" element={<RackDetailPage />} />
                      <Route path="/tables" element={<DataTablesPage />} />
                      <Route path="/energy" element={<EnergyAnalyticsPage />} />
                      <Route path="/thermal" element={<ThermalCoolingPage />} />
                      <Route path="/workloads" element={<WorkloadsPage />} />
                      <Route path="/workloads/:jobId" element={<WorkloadDetailPage />} />
                      <Route path="/predictions" element={<PredictionsPage />} />
                      <Route path="/optimization" element={<OptimizationPage />} />
                      <Route path="/anomalies" element={<AnomaliesPage />} />
                      <Route path="/anomalies/:anomalyId" element={<AnomalyDetailPage />} />
                      <Route path="/simulation" element={<SimulationPage />} />
                      <Route path="/sustainability" element={<SustainabilityPage />} />
                      <Route path="/reports" element={<ReportsPage />} />
                      <Route path="/models" element={<ModelCenterPage />} />
                      <Route path="/models/:modelId" element={<ModelDetailPage />} />
                      <Route path="/settings" element={<SettingsPage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </AppShell>
                } />
              </Routes>
            </BrowserRouter>
          </AiProvider>
        </AppProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;
