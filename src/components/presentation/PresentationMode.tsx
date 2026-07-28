import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize } from 'lucide-react';

import { TitleSlide } from './slides/TitleSlide';
import { ProjectFeaturesSlide } from './slides/ProjectFeaturesSlide';
import { TechStackSlide } from './slides/TechStackSlide';
import { ArchitectureSlide } from './slides/ArchitectureSlide';
import { DecisionIntelligenceSlide } from './slides/DecisionIntelligenceSlide';
import { ThermalSlide } from './slides/ThermalSlide';
import { MlXgbWhatSlide } from './slides/MlXgbWhatSlide';
import { MlXgbHowSlide } from './slides/MlXgbHowSlide';
import { MlRfWhatSlide } from './slides/MlRfWhatSlide';
import { MlRfHowSlide } from './slides/MlRfHowSlide';
import { MlIfWhatSlide } from './slides/MlIfWhatSlide';
import { MlIfHowSlide } from './slides/MlIfHowSlide';
import { MlDqnWhatSlide } from './slides/MlDqnWhatSlide';
import { MlDqnHowSlide } from './slides/MlDqnHowSlide';
import { EnergyAiSlide } from './slides/EnergyAiSlide';
import { LlmModelDetailsSlide } from './slides/LlmModelDetailsSlide';
import { EnergyAiFlowchartSlide } from './slides/EnergyAiFlowchartSlide';
import { SummarySlide } from './slides/SummarySlide';

export const PresentationMode: React.FC = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    <TitleSlide key="title" />,
    <ProjectFeaturesSlide key="features" />,
    <TechStackSlide key="techstack" />,
    <ArchitectureSlide key="architecture" />,
    <DecisionIntelligenceSlide key="decisionintelligence" />,
    <ThermalSlide key="thermal" />,
    <MlXgbWhatSlide key="xgbwhat" />,
    <MlXgbHowSlide key="xgbhow" />,
    <MlRfWhatSlide key="rfwhat" />,
    <MlRfHowSlide key="rfhow" />,
    <MlIfWhatSlide key="ifwhat" />,
    <MlIfHowSlide key="ifhow" />,
    <MlDqnWhatSlide key="dqnwhat" />,
    <MlDqnHowSlide key="dqnhow" />,
    <EnergyAiSlide key="energyai" />,
    <LlmModelDetailsSlide key="llmdetails" />,
    <EnergyAiFlowchartSlide key="energyaiflowchart" />,
    <SummarySlide key="summary" />,
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? prev : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? prev : prev - 1));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'Escape') {
        navigate(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return (
    <div className="fixed inset-0 bg-slate-950 text-white flex flex-col z-[9999] overflow-hidden select-none font-sans">
      
      {/* Top Controls */}
      <div className="absolute top-6 right-6 flex items-center space-x-4 z-50 opacity-30 hover:opacity-100 transition-opacity">
        <button 
          className="p-3 bg-slate-800/80 hover:bg-slate-700 backdrop-blur-md rounded-full text-slate-300 hover:text-white transition-all shadow-lg"
          onClick={() => {
            if (!document.fullscreenElement) {
              document.documentElement.requestFullscreen().catch((err) => {
                console.log("Error attempting to enable fullscreen:", err.message);
              });
            } else {
              document.exitFullscreen();
            }
          }}
          title="Toggle Fullscreen"
        >
          <Maximize className="w-5 h-5" />
        </button>

        <button 
          className="p-3 bg-rose-500/20 hover:bg-rose-500/40 border border-rose-500/30 backdrop-blur-md rounded-full text-rose-300 hover:text-white transition-all shadow-lg"
          onClick={() => navigate(-1)}
          title="Exit Presentation Mode (ESC)"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Slide Carousel Container */}
      <div className="relative w-full h-full flex items-center justify-center">
        
        {/* Animated Active Slide */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
          >
            {slides[currentSlide]}
          </motion.div>
        </AnimatePresence>

      </div>

      {/* Progress Bar Indicator at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-slate-900 z-50">
        <motion.div 
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_10px_#10b981]"
          initial={{ width: '0%' }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

    </div>
  );
};
