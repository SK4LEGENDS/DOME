import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Server, 
  Search, 
  Flame, 
  Zap, 
  Thermometer, 
  ArrowRight 
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { infrastructureService } from '../../services/apiServices';
import { Rack, Zone } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';

import { InfrastructureMap } from '../../components/layout/InfrastructureMap';

export const InfrastructurePage: React.FC = () => {
  const navigate = useNavigate();
  const { selectedDc } = useApp();

  const [racks, setRacks] = useState<Rack[]>([]);
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [search, setSearch] = useState('');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showThermalOverlay, setShowThermalOverlay] = useState(false);

  const isMumbai = selectedDc.id === 'dc-2';

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [r, z] = await Promise.all([
        infrastructureService.getRacks(selectedDc.id),
        infrastructureService.getZones(selectedDc.id),
      ]);
      setRacks(r);
      setZones(z);
      setLoading(false);
    };
    fetchData();
  }, [selectedDc.id]);

  const filteredRacks = racks.filter(rack => {
    const matchesSearch = rack.id.toLowerCase().includes(search.toLowerCase()) || 
                          rack.zoneId.toLowerCase().includes(search.toLowerCase());
    const matchesZone = selectedZone === 'all' || rack.zoneId === selectedZone;
    const matchesStatus = selectedStatus === 'all' || rack.status === selectedStatus;
    return matchesSearch && matchesZone && matchesStatus;
  });

  const getHeatmapColor = (tempC: number) => {
    if (tempC >= 70) return 'bg-rose-600 border-rose-500 text-white animate-hotspot';
    if (tempC >= 62) return 'bg-amber-600 border-amber-500 text-white font-bold';
    if (tempC >= 50) return 'bg-emerald-600 border-emerald-500 text-white font-medium';
    return 'bg-emerald-600 border-emerald-500 text-white font-medium';
  };

  if (loading) {
    return (
      <div className="p-8 space-y-6 animate-pulse">
        <div className="h-10 bg-slate-200 dark:bg-slate-900 rounded w-1/3" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-44 bg-slate-200 dark:bg-slate-900 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 2D Digital Twin Heatmap */}
      <InfrastructureMap racks={racks} />

      {/* Topology Header */}
      <div className={`p-5 rounded-2xl border flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl ${
        isMumbai
          ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
      }`}>
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-xl border ${
            isMumbai
              ? 'bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border-rose-300 dark:border-rose-800'
              : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60'
          }`}>
            <Server className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">{selectedDc.name} Topology & Rack Inventory</h2>
              {isMumbai && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-rose-600 text-white font-extrabold tracking-wide uppercase animate-pulse">
                  MUMBAI RED ALERT
                </span>
              )}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {selectedDc.location} • SQLite DB Connected • {zones.length} Zones • {racks.length} Physical Racks
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowThermalOverlay(!showThermalOverlay)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center space-x-2 transition-all ${
              showThermalOverlay
                ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-700 shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-750'
            }`}
          >
            <Flame className="w-4 h-4 text-rose-500" />
            <span>{showThermalOverlay ? 'Thermal Overlay Active' : 'Show Thermal Heatmap'}</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs shadow-sm">
        <div className="flex items-center space-x-2 flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Rack ID..."
            className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Zone Filter */}
          <div className="flex items-center space-x-1.5">
            <span className="text-slate-500 dark:text-slate-400 font-semibold">Zone:</span>
            <select
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="all">All Zones</option>
              {zones.map(z => (
                <option key={z.id} value={z.id}>{z.name}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center space-x-1.5">
            <span className="text-slate-500 dark:text-slate-400 font-semibold">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="Healthy">Healthy</option>
              <option value="Warning">Warning</option>
              <option value="Critical">Critical</option>
              <option value="Offline">Offline</option>
            </select>
          </div>
        </div>
      </div>

      {/* Rack Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredRacks.map((rack) => (
          <div
            key={rack.id}
            onClick={() => navigate(`/infrastructure/racks/${rack.id}`)}
            className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md hover:scale-[1.02] ${
              showThermalOverlay
                ? getHeatmapColor(rack.temperatureC)
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-500/50'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-base font-mono tracking-tight text-slate-900 dark:text-white">{rack.id}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">
                  {rack.zoneId.toUpperCase()}
                </span>
              </div>
              <StatusBadge status={rack.status} size="sm" />
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                <span className="flex items-center space-x-1">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>Power Demand:</span>
                </span>
                <span className="font-mono font-bold">{rack.powerKw} kW</span>
              </div>

              <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                <span className="flex items-center space-x-1">
                  <Thermometer className="w-3.5 h-3.5 text-rose-500" />
                  <span>Rack Temp:</span>
                </span>
                <span className={`font-mono font-bold ${rack.temperatureC >= 65 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-800 dark:text-slate-200'}`}>
                  {rack.temperatureC}°C
                </span>
              </div>

              {/* Progress bars for GPU / CPU */}
              <div className="pt-2 space-y-1.5 border-t border-slate-200 dark:border-slate-800">
                <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400">
                  <span>GPU Compute:</span>
                  <span className="font-mono">{rack.gpuUtilization}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: `${rack.gpuUtilization}%` }} />
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
              <span>{rack.activeWorkloadCount} Workloads</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center space-x-1 hover:underline">
                <span>Inspect</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
