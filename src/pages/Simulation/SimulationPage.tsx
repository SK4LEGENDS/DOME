import React, { useState } from 'react';
import { 
  FlaskConical, 
  Play, 
  RotateCcw, 
  AlertTriangle, 
  History,
  Sliders
} from 'lucide-react';
import { simulationService } from '../../services/apiServices';
import { SimulationScenario, SimulationResult } from '../../types';

export const SimulationPage: React.FC = () => {
  const [scenario, setScenario] = useState<SimulationScenario>({
    name: 'High Load & Heatwave Scenario',
    gpuWorkloadPercent: 95,
    cpuWorkloadPercent: 80,
    ambientTempC: 32,
    coolingCapacityPercent: 75,
    fanSpeedPercent: 80,
    electricityPricePerKwh: 0.14,
    renewableSharePercent: 30,
    activeWorkloadsCount: 38,
  });

  const [result, setResult] = useState<SimulationResult | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [history, setHistory] = useState<Array<{ name: string; time: string; result: SimulationResult }>>([]);

  const handleRunSimulation = async () => {
    setIsSimulating(true);
    const res = await simulationService.runSimulation(scenario);
    setResult(res);
    setIsSimulating(false);

    setHistory(prev => [
      {
        name: scenario.name,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        result: res,
      },
      ...prev.slice(0, 4),
    ]);
  };

  const handleReset = () => {
    setScenario({
      name: 'Baseline Operational Scenario',
      gpuWorkloadPercent: 70,
      cpuWorkloadPercent: 60,
      ambientTempC: 24,
      coolingCapacityPercent: 85,
      fanSpeedPercent: 75,
      electricityPricePerKwh: 0.14,
      renewableSharePercent: 38.5,
      activeWorkloadsCount: 32,
    });
    setResult(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
            <FlaskConical className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">Simulation Lab — What-If Scenario Workbench</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">Physics-based thermal & energy simulation without risk to physical data center equipment</div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleReset}
            className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors flex items-center space-x-1.5 border border-slate-200 dark:border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Controls</span>
          </button>
          <button
            onClick={handleRunSimulation}
            disabled={isSimulating}
            className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center space-x-2"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isSimulating ? 'Running Physics Model...' : 'Run What-If Simulation'}</span>
          </button>
        </div>
      </div>

      {/* Controls & Results 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Interactive Scenario Controls */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Scenario Parameters</h3>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            {/* Scenario Name */}
            <div className="space-y-1">
              <label className="text-slate-500 dark:text-slate-400 font-semibold">Scenario Title:</label>
              <input
                type="text"
                value={scenario.name}
                onChange={(e) => setScenario({ ...scenario, name: e.target.value })}
                className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white"
              />
            </div>

            {/* GPU Workload Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-700 dark:text-slate-300">
                <span>GPU Workload Level:</span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{scenario.gpuWorkloadPercent}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={scenario.gpuWorkloadPercent}
                onChange={(e) => setScenario({ ...scenario, gpuWorkloadPercent: Number(e.target.value) })}
                className="w-full accent-emerald-500 bg-slate-200 dark:bg-slate-800"
              />
            </div>

            {/* CPU Workload Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-700 dark:text-slate-300">
                <span>CPU Workload Level:</span>
                <span className="font-mono font-bold text-teal-600 dark:text-teal-400">{scenario.cpuWorkloadPercent}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={scenario.cpuWorkloadPercent}
                onChange={(e) => setScenario({ ...scenario, cpuWorkloadPercent: Number(e.target.value) })}
                className="w-full accent-teal-500 bg-slate-200 dark:bg-slate-800"
              />
            </div>

            {/* Ambient Temp Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-700 dark:text-slate-300">
                <span>Ambient Temperature (Outside):</span>
                <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{scenario.ambientTempC}°C</span>
              </div>
              <input
                type="range"
                min="15"
                max="45"
                value={scenario.ambientTempC}
                onChange={(e) => setScenario({ ...scenario, ambientTempC: Number(e.target.value) })}
                className="w-full accent-rose-500 bg-slate-200 dark:bg-slate-800"
              />
            </div>

            {/* Cooling Capacity Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-700 dark:text-slate-300">
                <span>Cooling Capacity Available:</span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{scenario.coolingCapacityPercent}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={scenario.coolingCapacityPercent}
                onChange={(e) => setScenario({ ...scenario, coolingCapacityPercent: Number(e.target.value) })}
                className="w-full accent-emerald-500 bg-slate-200 dark:bg-slate-800"
              />
            </div>

            {/* Electricity Tariff Price Input */}
            <div className="space-y-1">
              <div className="flex justify-between text-slate-700 dark:text-slate-300">
                <span>Electricity Tariff ($/kWh):</span>
                <span className="font-mono font-bold text-amber-600 dark:text-amber-400">${scenario.electricityPricePerKwh}</span>
              </div>
              <input
                type="number"
                step="0.01"
                min="0.05"
                max="0.50"
                value={scenario.electricityPricePerKwh}
                onChange={(e) => setScenario({ ...scenario, electricityPricePerKwh: Number(e.target.value) })}
                className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Right 2 Cols: Simulation Results Matrix */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Simulation Outcome: <span className="text-emerald-600 dark:text-emerald-400">{result.scenarioName}</span>
                </h3>
                {result.isUnsafe && (
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-800 text-xs font-bold animate-pulse">
                    ⚠️ Unsafe Scenario Warning
                  </span>
                )}
              </div>

              {/* Warnings Banner */}
              {result.warnings.length > 0 && (
                <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 space-y-1.5 text-xs text-rose-800 dark:text-rose-300">
                  {result.warnings.map((w, idx) => (
                    <div key={idx} className="font-semibold flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
                      <span>{w}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Comparison Matrix Table */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                {/* Baseline */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">Current Baseline</span>
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">{result.baseline.powerKw} kW</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                    <div>PUE: <span className="font-mono text-slate-800 dark:text-slate-200">{result.baseline.pue}</span></div>
                    <div>Max Temp: <span className="font-mono text-slate-800 dark:text-slate-200">{result.baseline.maxTempC}°C</span></div>
                    <div>Hotspots: <span className="font-mono text-slate-800 dark:text-slate-200">{result.baseline.hotspotCount}</span></div>
                  </div>
                </div>

                {/* Simulated Scenario */}
                <div className={`p-4 rounded-xl border space-y-2 ${
                  result.isUnsafe ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800' : 'bg-slate-50 dark:bg-slate-850 border-slate-200 dark:border-slate-800'
                }`}>
                  <span className="text-[10px] font-bold uppercase text-amber-600 dark:text-amber-400">Simulated Scenario</span>
                  <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">{result.simulated.powerKw} kW</div>
                  <div className="text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
                    <div>PUE: <span className="font-mono text-amber-600 dark:text-amber-400 font-bold">{result.simulated.pue}</span></div>
                    <div>Max Temp: <span className={`font-mono font-bold ${result.simulated.maxTempC >= 70 ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'}`}>{result.simulated.maxTempC}°C</span></div>
                    <div>Hotspots: <span className="font-mono text-rose-600 dark:text-rose-400 font-bold">{result.simulated.hotspotCount}</span></div>
                  </div>
                </div>

                {/* AI Optimized Countermeasure */}
                {result.aiOptimized && (
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 space-y-2">
                    <span className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold uppercase">AI Countermeasure</span>
                    <div className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 font-mono">{result.aiOptimized.powerKw} kW</div>
                    <div className="text-[11px] text-emerald-800 dark:text-emerald-200 space-y-1">
                      <div>PUE: <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">{result.aiOptimized.pue}</span></div>
                      <div>Max Temp: <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">{result.aiOptimized.maxTempC}°C</span></div>
                      <div>Saving: <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">-{result.aiOptimized.savingKw} kW</span></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="p-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-slate-500 dark:text-slate-400 space-y-3 shadow-sm dark:shadow-xl">
              <FlaskConical className="w-12 h-12 text-slate-400 dark:text-slate-600 mx-auto" />
              <div className="text-sm font-semibold text-slate-800 dark:text-slate-300">Ready for Simulation</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Adjust scenario parameters on the left and click **Run What-If Simulation** to compute power, thermal, and PUE outcomes.
              </p>
            </div>
          )}

          {/* Simulation History */}
          {history.length > 0 && (
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                <History className="w-4 h-4 text-emerald-500" />
                <span>Simulation History (Session)</span>
              </div>

              <div className="space-y-2 text-xs">
                {history.map((h, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 flex justify-between items-center text-slate-700 dark:text-slate-300">
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white">{h.name}</span>
                      <span className="text-[10px] text-slate-400 ml-2">{h.time}</span>
                    </div>
                    <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {h.result.simulated.powerKw} kW (Max {h.result.simulated.maxTempC}°C)
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
