import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HealthDashboard from '@/components/HealthDashboard';
import FitnessTracker from '@/components/FitnessTracker';
import NutritionManager from '@/components/NutritionManager';
import SleepTracker from '@/components/SleepTracker';
import MentalHealthHub from '@/components/MentalHealthHub';
import AIAssistant from '@/components/AIAssistant';
import Navigation from '@/components/Navigation';

export default function Index() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <HealthDashboard />;
      case 'fitness':
        return <FitnessTracker />;
      case 'nutrition':
        return <NutritionManager />;
      case 'sleep':
        return <SleepTracker />;
      case 'mental':
        return <MentalHealthHub />;
      case 'ai':
        return <AIAssistant />;
      default:
        return <HealthDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ 
              duration: 0.3,
              ease: "easeInOut"
            }}
          >
            {renderActiveComponent()}
          </motion.div>
        </AnimatePresence>
      </div>
      
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}