import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Eye, 
  Calendar, 
  X 
} from 'lucide-react';

interface ReportItem {
  id: string;
  title: string;
  category: string;
  date: string;
  period: string;
  status: string;
  description: string;
}

export const ReportsPage: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState<ReportItem | null>(null);

  const reports: ReportItem[] = [
    {
      id: 'REP-01',
      title: 'Daily Energy & PUE Report',
      category: 'Energy',
      date: '2026-07-23',
      period: '24 Hours',
      status: 'Ready',
      description: 'Detailed hourly breakdown of IT load, cooling power, conversion loss, PUE metric, and cost calculations.',
    },
    {
      id: 'REP-02',
      title: 'Weekly Operational Efficiency Report',
      category: 'Infrastructure',
      date: '2026-07-20',
      period: '7 Days',
      status: 'Ready',
      description: 'Rack utilization efficiency, zone load balancing, CRAC COP performance, and hotspot frequency analysis.',
    },
    {
      id: 'REP-03',
      title: 'AI Optimization Countermeasure Audit',
      category: 'Optimization',
      date: '2026-07-22',
      period: '30 Days',
      status: 'Ready',
      description: 'Log of executed AI recommendations, power savings realized, thermal delta improvements, and SLA verification.',
    },
    {
      id: 'REP-04',
      title: 'Thermal Risk & Hotspot Mitigation Audit',
      category: 'Thermal',
      date: '2026-07-21',
      period: '14 Days',
      status: 'Ready',
      description: 'Rack-level CFD thermal trajectories, predicted overheat events, and airflow velocity diagnostics.',
    },
    {
      id: 'REP-05',
      title: 'Unsupervised Anomaly Incident Report',
      category: 'Anomalies',
      date: '2026-07-23',
      period: '24 Hours',
      status: 'Ready',
      description: 'Isolation Forest anomaly detections, probable root cause analysis, and resolution timestamps.',
    },
    {
      id: 'REP-06',
      title: 'ESG & Sustainability Environmental Report',
      category: 'Sustainability',
      date: '2026-07-01',
      period: 'Monthly',
      status: 'Ready',
      description: 'Renewable energy mix ratio, carbon footprint accounting, water usage metrics, and green energy compliance.',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">Facility Reports Catalog & Audit Logs</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">Automated operational summaries, ML performance logs & export placeholders</div>
          </div>
        </div>
      </div>

      {/* Reports Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((r) => (
          <div key={r.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm dark:shadow-xl hover:border-emerald-500/50 transition-all">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800">
                {r.id}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-300 dark:border-emerald-800">
                {r.status}
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{r.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{r.description}</p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>{r.date} ({r.period})</span>
              </div>
              <span className="font-semibold text-slate-700 dark:text-slate-300">{r.category}</span>
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={() => setSelectedReport(r)}
                className="flex-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors flex items-center justify-center space-x-1 border border-slate-200 dark:border-slate-700"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview</span>
              </button>
              <button
                onClick={() => alert(`Exporting ${r.title} as PDF/CSV...`)}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors flex items-center space-x-1 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Report Preview Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl p-6 space-y-4 text-slate-900 dark:text-white">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-emerald-500" />
                <h3 className="text-sm font-bold uppercase tracking-wider">{selectedReport.title}</h3>
              </div>
              <button onClick={() => setSelectedReport(null)}>
                <X className="w-5 h-5 text-slate-400 hover:text-slate-900 dark:hover:text-white" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 font-mono text-slate-800 dark:text-slate-200">
                <div className="text-emerald-600 dark:text-emerald-400 font-bold">--- REPORT SUMMARY METRICS ---</div>
                <div>Facility: Chennai DC-01</div>
                <div>Date: {selectedReport.date} ({selectedReport.period})</div>
                <div>Avg Facility Power: 842.4 kW</div>
                <div>PUE Average: 1.24</div>
                <div>Total Energy Consumed: 18,420 kWh</div>
                <div>AI Energy Saved: 1,120 kWh (6.1%)</div>
                <div>Operational Status: All SLAs Met (99.9%)</div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs">
              <button
                onClick={() => setSelectedReport(null)}
                className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  alert(`Downloading ${selectedReport.title} CSV file...`);
                  setSelectedReport(null);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center space-x-1 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Report CSV</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
