'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface ColorCardProps {
  color: string;
  onCopy: (color: string) => void;
}

export default function ColorCard({ color, onCopy }: ColorCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(color);
      onCopy(color);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const rgb = hexToRgb(color);

  return (
    <motion.div
      className="relative cursor-pointer rounded-2xl overflow-hidden shadow-2xl border-2 border-white/30 backdrop-blur-md group"
      whileHover={{
        scale: 1.08,
        rotateY: 10,
        rotateX: 5,
        z: 50
      }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 30, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{
        duration: 0.5,
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      onClick={handleCopy}
      style={{ backgroundColor: color }}
    >
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
        initial={{ x: '-200%' }}
        whileHover={{ x: '200%' }}
        transition={{ duration: 0.6 }}
      />

      <div className="h-40 flex items-end p-5 relative">
        {/* Enhanced gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

        {/* Color info card */}
        <motion.div
          className="relative z-10 text-white bg-black/70 backdrop-blur-md rounded-xl px-4 py-3 border border-white/30 shadow-lg"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="font-mono text-sm font-bold tracking-wide">{color.toUpperCase()}</div>
          {rgb && (
            <div className="font-mono text-xs opacity-80 mt-1">
              {rgb.r}, {rgb.g}, {rgb.b}
            </div>
          )}
        </motion.div>
      </div>

      {/* Enhanced copy feedback */}
      {copied && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-emerald-500/95 to-teal-600/95 backdrop-blur-md flex flex-col items-center justify-center rounded-2xl shadow-2xl"
          initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          exit={{ opacity: 0, scale: 0.5, rotateY: 90 }}
          transition={{
            duration: 0.4,
            type: "spring",
            stiffness: 200
          }}
        >
          <motion.div
            className="text-4xl mb-2"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.1, type: "spring" }}
          >
            ✅
          </motion.div>
          <motion.span
            className="text-white font-bold text-lg"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Copied!
          </motion.span>
        </motion.div>
      )}

      {/* Hover glow effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(45deg, ${color}20, ${color}40, ${color}20)`,
          filter: 'blur(20px)'
        }}
      />
    </motion.div>
  );
}