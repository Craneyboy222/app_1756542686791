'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    setIsLoaded(true);
  }, []);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Local Food Discovery App
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover hidden local gems and authentic cuisine experiences
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Get Started
          </button>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0 }}
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Restaurant Discovery</h3>
            <p className="text-gray-600 mb-6">
              Advanced restaurant discovery functionality with modern UI and seamless user experience.
            </p>
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              Learn More →
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Authentic Reviews</h3>
            <p className="text-gray-600 mb-6">
              Advanced authentic reviews functionality with modern UI and seamless user experience.
            </p>
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              Learn More →
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Food Photography</h3>
            <p className="text-gray-600 mb-6">
              Advanced food photography functionality with modern UI and seamless user experience.
            </p>
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              Learn More →
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.30000000000000004 }}
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Cultural Stories</h3>
            <p className="text-gray-600 mb-6">
              Advanced cultural stories functionality with modern UI and seamless user experience.
            </p>
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              Learn More →
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}