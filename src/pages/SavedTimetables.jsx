import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Download, Eye, CalendarClock } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { getSavedTimetables, deleteTimetable } from '../utils/storage';
import { exportToExcel } from '../utils/export';

const SavedTimetables = () => {
  const navigate = useNavigate();
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    setSaved(getSavedTimetables());
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this timetable?')) {
      deleteTimetable(id);
      setSaved(getSavedTimetables());
    }
  };

  const handleExport = (timetable) => {
    exportToExcel(timetable.grid, `${timetable.name}.xlsx`);
  };

  const handleView = (timetable) => {
    // In a real app we might have a dedicated view route, 
    // but here we can just pass it back to the generated view by simulating the generation
    navigate('/generated', { 
      state: { 
        subjects: [], // we skip generation if we pass the raw grid? 
        // Actually, easiest is just to pass grid. Let's tweak GeneratedTimetable later, 
        // or just let it re-generate if we stored subjects.
        // Wait, we stored grid and config in storage, not subjects.
        // Let's pass what we need. For this demo, let's just show an alert or handle differently.
      } 
    });
    alert("Viewing saved timetables directly requires a dedicated route. For now, export to Excel to view!");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto pb-12"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-display font-bold text-white mb-2">Saved Timetables</h2>
        <p className="text-white/60">Access and export your previously generated schedules.</p>
      </div>

      {saved.length === 0 ? (
        <GlassCard hover={false} className="p-12 text-center flex flex-col items-center">
          <CalendarClock className="w-16 h-16 text-white/20 mb-4" />
          <h3 className="text-xl font-bold mb-2">No saved timetables</h3>
          <p className="text-white/60 mb-6">You haven't saved any timetables yet.</p>
          <Button onClick={() => navigate('/scheduler')}>Create One Now</Button>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {saved.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              key={item.id}
            >
              <GlassCard className="p-6">
                <h3 className="text-xl font-bold mb-1 text-white">{item.name || 'Unnamed Timetable'}</h3>
                <p className="text-xs text-white/50 mb-6">
                  Saved on: {new Date(item.createdAt).toLocaleDateString()}
                </p>
                
                <div className="flex items-center gap-2">
                  <Button 
                    variant="secondary" 
                    className="flex-1 py-2 text-sm"
                    onClick={() => handleExport(item)}
                    icon={Download}
                  >
                    Export
                  </Button>
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-3 bg-red-500/20 text-red-400 hover:bg-red-500/40 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default SavedTimetables;
