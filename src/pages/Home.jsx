import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CalendarPlus, Zap, LayoutGrid } from 'lucide-react';
import Button from '../components/Button';
import GlassCard from '../components/GlassCard';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    { icon: Zap, title: "AI-Powered", desc: "Intelligent distribution of your subjects across the week." },
    { icon: LayoutGrid, title: "Beautiful UI", desc: "Modern glassmorphism design that looks great on any screen." },
    { icon: CalendarPlus, title: "Easy Export", desc: "Download your generated timetables instantly to Excel." }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl space-y-8"
      >
        <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-lg">
          Master Your Time with <br/>
          <span className="text-gradient">TimeTravel Scheduler</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
          The most beautiful and intelligent way to generate your weekly timetables. 
          Say goodbye to spreadsheet headaches and hello to modern scheduling.
        </p>

        <div className="pt-4">
          <Button 
            onClick={() => navigate('/scheduler')} 
            className="text-lg px-8 py-4"
          >
            Start Scheduling Now
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16">
          {features.map((feature, i) => (
            <GlassCard key={i} delay={0.2 + i * 0.1} className="p-6 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white/90">{feature.title}</h3>
              <p className="text-sm text-white/60">{feature.desc}</p>
            </GlassCard>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
