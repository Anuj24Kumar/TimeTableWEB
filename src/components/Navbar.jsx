import React from 'react';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-20 border-b border-white/10 glass bg-surface/50 sticky top-0 z-50 px-6 flex items-center justify-between"
    >
      <div className="flex items-center gap-3">
        {/* Mobile menu toggle */}
        <button className="md:hidden p-2 hover:bg-white/5 rounded-lg transition-colors">
          <Menu className="w-6 h-6 text-white/70" />
        </button>
        
        <Link to="/" className="flex items-center gap-2 group md:hidden">
          <div className="p-2 bg-primary/20 rounded-xl group-hover:bg-primary/30 transition-colors">
            <img src="https://cdn-icons-png.flaticon.com/512/4730/4730815.png" alt="TimeTravel Logo" className="w-6 h-6 object-contain" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-gradient">
            TimeTravel
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {/* Future feature: user profile or settings could go here */}
        <div className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center">
          <span className="text-sm font-medium">U</span>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
