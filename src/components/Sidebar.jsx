import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, CalendarPlus, CalendarDays, Bookmark } from 'lucide-react';

const Sidebar = ({ className = '' }) => {
  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Scheduler', path: '/scheduler', icon: CalendarPlus },
    { name: 'Saved', path: '/saved', icon: Bookmark },
  ];

  return (
    <motion.aside 
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={`w-72 border-r border-white/10 glass bg-surface/50 flex-col py-8 px-6 z-20 ${className}`}
    >
      <Link to="/" className="flex items-center gap-3 mb-12 group px-2">
        <div className="p-2 bg-primary/20 rounded-xl group-hover:bg-primary/30 transition-colors">
          <img src="https://cdn-icons-png.flaticon.com/512/4730/4730815.png" alt="TimeTravel Logo" className="w-7 h-7 object-contain" />
        </div>
        <span className="font-display font-bold text-2xl tracking-tight text-gradient">
          TimeTravel
        </span>
      </Link>

      <nav className="flex-1 flex flex-col gap-2">
        <div className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2 px-2">
          Menu
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                  isActive 
                    ? 'bg-primary/20 text-white shadow-lg border border-primary/30' 
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto pt-8 px-2">
        <div className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 text-sm">
          <p className="text-white/80 font-medium mb-1">Need help?</p>
          <p className="text-white/50 text-xs">Read the documentation or reach out to support.</p>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
