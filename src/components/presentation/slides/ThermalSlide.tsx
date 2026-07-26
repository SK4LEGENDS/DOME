import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { InfrastructureMap } from '../../layout/InfrastructureMap';
import { useApp } from '../../../contexts/AppContext';
import { infrastructureService } from '../../../services/apiServices';
import { Rack } from '../../../types';
import { ThermometerSnowflake, Activity, Zap, ArrowRight, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const ThermalSlide: React.FC = () => {
  const { selectedDc } = useApp();
  const [racks, setRacks] = useState<Rack[]>([]);

  useEffect(() => {
    infrastructureService.getRacks(selectedDc.id).then(setRacks).catch(console.error);
  }, [selectedDc.id]);

  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-16 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-blue-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <ThermometerSnowflake className="w-4 h-4" />
            <span>DIGITAL TWIN & SPATIAL TELEMETRY</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Live Spatial Telemetry Data Flow
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 05 / 17</span>
        </div>
      </div>

      {/* 2-Column Data Flow Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto z-10 w-full max-w-7xl mx-auto items-center">
        
        {/* Left Side: Data Flow Context & Storytelling */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-5 space-y-5"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold">Telemetry Data Flow</span>
            <h3 className="text-2xl font-bold text-white">How IoT Telemetry Map Works</h3>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-blue-400 font-mono font-bold">
                <span>1. Sensor Signal Ingestion</span>
                <span className="text-[10px] text-slate-500 font-normal">IoT Packets</span>
              </div>
              <p className="text-slate-300">500ms continuous temperature & airflow telemetry packets stream directly from physical server racks.</p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-emerald-400 font-mono font-bold">
                <span>2. WebSocket Event Broadcast</span>
                <span className="text-[10px] text-slate-500 font-normal">FastAPI WS</span>
              </div>
              <p className="text-slate-300">FastAPI backend parses sensor payloads and broadcasts state updates to the UI under 50ms latency.</p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-rose-400 font-mono font-bold">
                <span>3. Dynamic Thermal Mapping</span>
                <span className="text-[10px] text-slate-500 font-normal">SLA Alert</span>
              </div>
              <p className="text-slate-300">Racks exceeding 70°C automatically trigger red pulse highlights (e.g., R014 & R017) for immediate operator action.</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Embedded Live Heatmap */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-7"
        >
          <InfrastructureMap racks={racks} />
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>LIVE DIGITAL TWIN SPATIAL MAPPING • CHENNAI DC-01</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
