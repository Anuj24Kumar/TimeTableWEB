import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Trash2, Settings2 } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';

const SchedulerForm = () => {
  const navigate = useNavigate();
  const [config, setConfig] = useState({ daysPerWeek: 5, periodsPerDay: 6 });
  const [subjects, setSubjects] = useState([
    { id: '1', name: 'Mathematics', teacher: 'Dr. Smith', hoursPerWeek: 4 },
    { id: '2', name: 'Physics', teacher: 'Prof. Johnson', hoursPerWeek: 3 },
  ]);

  const addSubject = () => {
    setSubjects([...subjects, { id: Date.now().toString(), name: '', teacher: '', hoursPerWeek: 1 }]);
  };

  const updateSubject = (id, field, value) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const removeSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, we'd pass this state via context, redux, or route state
    navigate('/generated', { state: { subjects, config } });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto pb-12"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-display font-bold text-white mb-2">Create New Timetable</h2>
        <p className="text-white/60">Configure your grid and add subjects to generate a schedule.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Configuration Section */}
        <GlassCard hover={false} className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
            <Settings2 className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-bold">Grid Configuration</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Days per Week</label>
              <input 
                type="number" min="1" max="7" required
                value={config.daysPerWeek}
                onChange={(e) => setConfig({...config, daysPerWeek: parseInt(e.target.value)})}
                className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">Periods per Day</label>
              <input 
                type="number" min="1" max="12" required
                value={config.periodsPerDay}
                onChange={(e) => setConfig({...config, periodsPerDay: parseInt(e.target.value)})}
                className="w-full bg-surface border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </GlassCard>

        {/* Subjects Section */}
        <GlassCard hover={false} className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
            <h3 className="text-xl font-bold">Subjects & Teachers</h3>
            <Button type="button" variant="secondary" onClick={addSubject} icon={Plus} className="px-4 py-2 text-sm">
              Add Subject
            </Button>
          </div>

          <div className="space-y-4">
            {subjects.map((subject, index) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                key={subject.id} 
                className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-surfaceHover/50 p-4 rounded-xl border border-white/5"
              >
                <div className="md:col-span-4">
                  <input 
                    type="text" placeholder="Subject Name" required
                    value={subject.name}
                    onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                    className="w-full bg-background/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div className="md:col-span-4">
                  <input 
                    type="text" placeholder="Teacher Name" required
                    value={subject.teacher}
                    onChange={(e) => updateSubject(subject.id, 'teacher', e.target.value)}
                    className="w-full bg-background/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div className="md:col-span-3">
                  <input 
                    type="number" placeholder="Hours/Week" min="1" required
                    value={subject.hoursPerWeek}
                    onChange={(e) => updateSubject(subject.id, 'hoursPerWeek', e.target.value)}
                    className="w-full bg-background/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div className="md:col-span-1 flex justify-end">
                  <button 
                    type="button" 
                    onClick={() => removeSubject(subject.id)}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
            {subjects.length === 0 && (
              <p className="text-center text-white/50 py-8">No subjects added yet. Click "Add Subject" to begin.</p>
            )}
          </div>
        </GlassCard>

        <div className="flex justify-end pt-4">
          <Button type="submit" className="text-lg px-10">
            Generate Timetable
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

export default SchedulerForm;
