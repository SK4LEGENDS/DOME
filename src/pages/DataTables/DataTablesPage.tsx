import React, { useState, useEffect } from 'react';
import { Table, Server, Search, Filter, LayoutGrid, Cpu } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { infrastructureService } from '../../services/apiServices';
import { Rack } from '../../types';
import { Link } from 'react-router-dom';

export const DataTablesPage: React.FC = () => {
  const { selectedDc } = useApp();
  const [activeTab, setActiveTab] = useState<'racks' | 'servers'>('racks');
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (activeTab === 'racks') {
          const data = await infrastructureService.getRacks(selectedDc.id);
          setRecords(data);
        } else {
          const data = await infrastructureService.getServers(selectedDc.id);
          setRecords(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [selectedDc.id, activeTab]);

  const filteredRecords = records.filter(record => 
    record.id?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    record.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (record.zoneId && record.zoneId.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (record.rackId && record.rackId.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
            <Table className="w-6 h-6 mr-3 text-emerald-500" />
            Database Tables
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Raw telemetry and infrastructure records for {selectedDc.name}
          </p>
        </div>
        
        {/* Tabs */}
        <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-lg flex space-x-1 self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('racks')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === 'racks'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <LayoutGrid className="w-4 h-4 mr-2" />
            Racks
          </button>
          <button
            onClick={() => setActiveTab('servers')}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === 'servers'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <Cpu className="w-4 h-4 mr-2" />
            Servers
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col h-[calc(100vh-220px)]">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-slate-50 dark:bg-slate-800/30">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={`Search ${activeTab}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 w-64"
              />
            </div>
            <button className="flex items-center px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <Filter className="w-4 h-4 mr-2 text-slate-400" />
              Filter
            </button>
          </div>
          <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Showing {filteredRecords.length} records
          </div>
        </div>

        {/* Table Container */}
        <div className="flex-1 overflow-auto">
          {loading ? (
            <div className="p-8 space-y-4 animate-pulse">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="h-12 bg-slate-100 dark:bg-slate-800/50 rounded-lg w-full" />
              ))}
            </div>
          ) : (
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead className="sticky top-0 bg-slate-100 dark:bg-slate-950 z-10 shadow-sm">
                <tr className="text-xs text-slate-500 dark:text-slate-400">
                  {activeTab === 'racks' ? (
                    <>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider">Rack ID</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider">Zone</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider">Status</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">Power (kW)</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">Temp (°C)</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">CPU Util %</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">GPU Util %</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">Mem Util %</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">Servers</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">Workloads</th>
                    </>
                  ) : (
                    <>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider">Server ID</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider">Rack ID</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider">Model</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider">Status</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">CPU Util %</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">GPU Util %</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">Mem Util %</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">Power (kW)</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">Temp (°C)</th>
                      <th className="py-3 px-4 font-bold uppercase tracking-wider text-right">Active Jobs</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-slate-100 dark:divide-slate-800/60">
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-8 text-center text-slate-500">
                      No records found matching your search.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      {activeTab === 'racks' ? (
                        <>
                          <td className="py-3 px-4 font-medium">
                            <Link to={`/infrastructure/racks/${record.id}`} className="text-emerald-600 dark:text-emerald-400 hover:underline flex items-center">
                              <Server className="w-3.5 h-3.5 mr-1.5" />
                              {record.id}
                            </Link>
                          </td>
                          <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{record.zoneId}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                              record.status === 'Healthy' ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400' :
                              record.status === 'Warning' ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400' :
                              record.status === 'Critical' ? 'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-400' :
                              'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                            }`}>
                              {record.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300">
                            {record.powerKw?.toLocaleString()}
                          </td>
                          <td className={`py-3 px-4 text-right font-mono ${record.temperatureC > (record.targetTemperatureC || 25) + 5 ? 'text-rose-600 dark:text-rose-400 font-bold' : 'text-slate-700 dark:text-slate-300'}`}>
                            {record.temperatureC?.toFixed(1)}
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300">
                            {record.cpuUtilization}%
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300">
                            {record.gpuUtilization}%
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300">
                            {record.memoryUtilization}%
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300">
                            {record.serverCount}
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300">
                            {record.activeWorkloadCount}
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="py-3 px-4 font-medium text-slate-900 dark:text-white flex items-center">
                            <Cpu className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                            {record.id}
                          </td>
                          <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                            <Link to={`/infrastructure/racks/${record.rackId}`} className="text-emerald-600 dark:text-emerald-400 hover:underline">
                              {record.rackId}
                            </Link>
                          </td>
                          <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{record.model}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                              record.status === 'Healthy' ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400' :
                              record.status === 'Warning' ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400' :
                              record.status === 'Critical' ? 'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-400' :
                              'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                            }`}>
                              {record.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300">
                            {record.cpuUtilization}%
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300">
                            {record.gpuUtilization}%
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300">
                            {record.memoryUtilization}%
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300">
                            {record.powerKw?.toFixed(1)}
                          </td>
                          <td className={`py-3 px-4 text-right font-mono ${record.temperatureC > 40 ? 'text-rose-600 dark:text-rose-400 font-bold' : 'text-slate-700 dark:text-slate-300'}`}>
                            {record.temperatureC?.toFixed(1)}
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-700 dark:text-slate-300">
                            {record.activeJobsCount}
                          </td>
                        </>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
