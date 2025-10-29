'use client';

import { motion } from 'framer-motion';
import ColorCard from './ColorCard';

interface PaletteListProps {
  palettes: string[][];
  onCopy: (color: string) => void;
}

export default function PaletteList({ palettes, onCopy }: PaletteListProps) {
  if (palettes.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No saved palettes yet. Save some colors to see them here!</p>
      </div>
    );
  }

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        className="text-3xl font-bold text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        💖 Saved Palettes
      </motion.h2>
      {palettes.map((palette, index) => (
        <motion.div
          key={index}
          className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white/20"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, delay: index * 0.15 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {palette.map((color, colorIndex) => (
              <ColorCard
                key={colorIndex}
                color={color}
                onCopy={onCopy}
              />
            ))}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}