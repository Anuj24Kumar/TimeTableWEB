import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

const Loader = ({ message = "Generating Time Travel Data..." }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="relative"
      >
        <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
        <Clock className="w-16 h-16 text-primary relative z-10" />
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 text-lg text-white/70 font-medium tracking-wide"
      >
        {message}
      </motion.p>
    </div>
  );
};

export default Loader;
