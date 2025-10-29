'use client';

import { motion } from 'framer-motion';

export default function Header() {
  return (
    <motion.header
      className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-8 px-4 shadow-xl"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
              🎨 Color Palette Generator
            </span>
          </h1>
          <p className="text-lg opacity-90 font-light">
            Create stunning color palettes with ease ✨
          </p>
        </motion.div>

        {/* Compact feature indicators */}
        <motion.div
          className="flex flex-wrap justify-center items-center gap-4 mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {[
            { icon: '🎲', text: 'Generate' },
            { icon: '📋', text: 'Copy' },
            { icon: '💾', text: 'Save' },
            { icon: '✨', text: 'Animate' }
          ].map((feature, index) => (
            <motion.div
              key={feature.text}
              className="flex items-center space-x-1 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1 border border-white/20"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <span className="text-lg">{feature.icon}</span>
              <span className="text-xs font-medium">{feature.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.header>
  );
}