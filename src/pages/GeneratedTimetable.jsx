import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Save, ArrowLeft } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import Loader from '../components/Loader';
import { generateTimetable } from '../utils/timetableGenerator';
import { saveTimetable } from '../utils/storage';
import { exportToExcel } from '../utils/export';

const GeneratedTimetable = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [grid, setGrid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saveName, setSaveName] = useState('My Timetable');

  const { subjects, config } = location.state || {};

  useEffect(() => {
    if (!subjects || !config) {
      navigate('/scheduler');
      return;
    }

    // Simulate AI generation delay for effect
    const timer = setTimeout(() => {
      const generatedGrid = generateTimetable(subjects, config);
      setGrid(generatedGrid);
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [subjects, config, navigate]);

  const handleSave = () => {
    saveTimetable({ name: saveName, grid, config });
    navigate('/saved');
  };

  const handleExport = () => {
    exportToExcel(grid, `${saveName}.xlsx`);
  };

  if (loading) {
    return <Loader />;
  }

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto pb-12"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/60 hover:text-white mb-2 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Editor
          </button>
          <h2 className="text-3xl font-display font-bold text-white mb-2">Your Timetable</h2>
          <div className="flex items-center gap-2">
            <input 
              type="text" 
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              className="bg-transparent border-b border-white/20 text-white focus:outline-none focus:border-primary px-1 py-1 w-64"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="secondary" onClick={handleExport} icon={Download}>
            Export Excel
          </Button>
          <Button onClick={handleSave} icon={Save}>
            Save
          </Button>
        </div>
      </div>

      <GlassCard hover={false} className="p-1 md:p-6 overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Header Row */}
          <div className="grid grid-cols-[100px_repeat(auto-fit,minmax(0,1fr))] gap-2 mb-2">
            <div className="p-3 bg-surface rounded-xl font-bold text-white/50 text-center flex items-center justify-center">
              Day / Per
            </div>
            {Array.from({ length: config.periodsPerDay }).map((_, i) => (
              <div key={i} className="p-3 bg-surface rounded-xl font-bold text-center text-primary">
                Period {i + 1}
              </div>
            ))}
          </div>

          {/* Grid Rows */}
          {grid.map((dayClasses, dayIndex) => (
            <div key={dayIndex} className="grid grid-cols-[100px_repeat(auto-fit,minmax(0,1fr))] gap-2 mb-2">
              <div className="p-3 bg-surfaceHover rounded-xl font-bold flex items-center justify-center text-center">
                {days[dayIndex] || `Day ${dayIndex + 1}`}
              </div>
              {dayClasses.map((cls, periodIndex) => (
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: (dayIndex * 0.05) + (periodIndex * 0.05) }}
                  key={periodIndex} 
                  className={`p-3 rounded-xl flex flex-col items-center justify-center text-center min-h-[80px] ${
                    cls ? 'bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10' : 'bg-surface/30 border border-white/5'
                  }`}
                >
                  {cls ? (
                    <>
                      <span className="font-bold text-sm text-white block mb-1">{cls.name}</span>
                      <span className="text-xs text-white/60">{cls.teacher}</span>
                    </>
                  ) : (
                    <span className="text-white/20 text-sm italic">- Free -</span>
                  )}
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default GeneratedTimetable;
