import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Home, Activity, Utensils, Moon, Brain, MessageCircle, Settings, User } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, color: 'text-blue-600' },
    { id: 'fitness', label: 'Fitness', icon: Activity, color: 'text-orange-600', badge: '2' },
    { id: 'nutrition', label: 'Nutrition', icon: Utensils, color: 'text-green-600' },
    { id: 'sleep', label: 'Sleep', icon: Moon, color: 'text-purple-600' },
    { id: 'mental', label: 'Mental', icon: Brain, color: 'text-violet-600', badge: '!' },
    { id: 'ai', label: 'AI Assistant', icon: MessageCircle, color: 'text-cyan-600' }
  ];

  return (
    <div className="bg-white/80 backdrop-blur-sm border-t border-gray-200/50 px-4 py-3">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {navItems.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center space-y-1 px-3 py-2 h-auto ${
                activeTab === item.id
                  ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              <div className="relative">
                <item.icon className={`h-5 w-5 ${activeTab === item.id ? item.color : ''}`} />
                {item.badge && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center text-xs"
                  >
                    {item.badge}
                  </Badge>
                )}
              </div>
              <span className="text-xs font-medium">{item.label}</span>
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Navigation;
