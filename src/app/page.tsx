'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import ColorCard from './components/ColorCard';
import PaletteList from './components/PaletteList';
import Footer from './components/Footer';

const randomColor = () => {
  const color = Math.floor(Math.random() * 16777215).toString(16);
  return `#${color.padStart(6, "0")}`;
};

export default function Home() {
  const [currentPalette, setCurrentPalette] = useState<string[]>([]);
  const [savedPalettes, setSavedPalettes] = useState<string[][]>([]);
  const [copiedColor, setCopiedColor] = useState<string>('');

  useEffect(() => {
    // Load saved palettes from localStorage on mount
    const saved = localStorage.getItem('palettes');
    if (saved) {
      setSavedPalettes(JSON.parse(saved));
    }
    // Generate initial palette
    generatePalette();
  }, []);

  const generatePalette = () => {
    const newPalette = Array.from({ length: 5 }, () => randomColor());
    setCurrentPalette(newPalette);
  };

  const savePalette = () => {
    if (currentPalette.length === 0) return;

    const updatedPalettes = [...savedPalettes, [...currentPalette]];
    setSavedPalettes(updatedPalettes);
    localStorage.setItem('palettes', JSON.stringify(updatedPalettes));
  };

  const handleCopy = (color: string) => {
    setCopiedColor(color);
    setTimeout(() => setCopiedColor(''), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-blue-900 dark:to-indigo-900">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* Controls */}
        <motion.div
          className="flex flex-col sm:flex-row gap-8 justify-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.button
            onClick={generatePalette}
            className="group relative px-10 py-5 bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 hover:from-violet-600 hover:via-purple-600 hover:to-pink-600 text-white font-bold rounded-2xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 overflow-hidden"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 25px 50px -12px rgba(139, 92, 246, 0.25)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Button shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
              initial={{ x: '-200%' }}
              whileHover={{ x: '200%' }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10 flex items-center gap-3">
              <motion.span
                className="text-2xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎲
              </motion.span>
              Generate Palette
            </span>
          </motion.button>

          <motion.button
            onClick={savePalette}
            disabled={currentPalette.length === 0}
            className="group relative px-10 py-5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold rounded-2xl shadow-2xl hover:shadow-emerald-500/25 transition-all duration-500 overflow-hidden disabled:cursor-not-allowed disabled:opacity-60"
            whileHover={{
              scale: currentPalette.length > 0 ? 1.05 : 1,
              boxShadow: currentPalette.length > 0 ? "0 25px 50px -12px rgba(16, 185, 129, 0.25)" : "none"
            }}
            whileTap={{ scale: currentPalette.length > 0 ? 0.98 : 1 }}
          >
            {/* Button shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
              initial={{ x: '-200%' }}
              whileHover={{ x: '200%' }}
              transition={{ duration: 0.6 }}
            />
            <span className="relative z-10 flex items-center gap-3">
              <motion.span
                className="text-2xl"
                animate={{
                  scale: currentPalette.length > 0 ? [1, 1.1, 1] : 1
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                💾
              </motion.span>
              Save Palette
            </span>
          </motion.button>
        </motion.div>

        {/* Current Palette */}
        {currentPalette.length > 0 && (
          <motion.div
            className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 mb-16"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.h2
              className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              🎨 Current Palette
            </motion.h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {currentPalette.map((color, index) => (
                <motion.div
                  key={`${color}-${index}`}
                  initial={{ opacity: 0, y: 30, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.8 + index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                >
                  <ColorCard
                    color={color}
                    onCopy={handleCopy}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Enhanced copied notification */}
        {copiedColor && (
          <motion.div
            className="fixed top-6 right-6 z-50"
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <motion.span
                  className="text-2xl"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: "spring" }}
                >
                  ✅
                </motion.span>
                <div>
                  <div className="font-bold text-sm">Color Copied!</div>
                  <div className="font-mono text-xs opacity-90">{copiedColor}</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Saved Palettes */}
        <PaletteList palettes={savedPalettes} onCopy={handleCopy} />
      </div>

      <Footer />
    </div>
  );
}
