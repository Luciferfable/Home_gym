import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Heart, Activity, Brain, Moon, Utensils, Target, TrendingUp, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface HealthMetric {
  id: string;
  title: string;
  value: number;
  unit: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  trend: number;
  status: 'excellent' | 'good' | 'fair' | 'poor';
}

const HealthDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [pulseAnimation, setPulseAnimation] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setPulseAnimation(prev => !prev);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const healthMetrics: HealthMetric[] = [
    
    {
      id: 'steps',
      title: 'Steps',
      value: 8420,
      unit: 'steps',
      icon: Activity,
      color: 'text-blue-500',
      trend: 15,
      status: 'good'
    },
    {
      id: 'sleep',
      title: 'Sleep Quality',
      value: 87,
      unit: '%',
      icon: Moon,
      color: 'text-purple-500',
      trend: -3,
      status: 'good'
    },
    {
      id: 'stress',
      title: 'Stress Level',
      value: 23,
      unit: '%',
      icon: Brain,
      color: 'text-green-500',
      trend: -8,
      status: 'excellent'
    },
    {
      id: 'time-spent',
      title: 'Time Spent This Week',
      value: 360,
      unit: 'mins',
      icon: Target,
      color: 'text-orange-500',
      trend: 0,
      status: 'goal: 6 hrs'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-500';
      case 'good': return 'bg-blue-500';
      case 'fair': return 'bg-yellow-500';
      case 'poor': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 min-h-screen">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Good {currentTime.getHours() < 12 ? 'Morning' : currentTime.getHours() < 17 ? 'Afternoon' : 'Evening'}, Alex
          </h1>
          <p className="text-slate-600 mt-1">Your health ecosystem is thriving today</p>
        </div>
        <Avatar className="h-12 w-12 ring-2 ring-blue-200">
          <AvatarImage src="/api/placeholder/48/48" />
          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white">A</AvatarFallback>
        </Avatar>
      </motion.div>

      {/* AI Health Score */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Card className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">AI Health Score</h3>
                <div className="flex items-center space-x-2">
                  <motion.span
                    animate={{ scale: pulseAnimation ? 1.05 : 1 }}
                    className="text-4xl font-bold"
                  >
                    92
                  </motion.span>
                  <div className="flex items-center">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="text-sm">+5</span>
                  </div>
                </div>
                <p className="text-emerald-100 text-sm mt-1">Excellent overall health</p>
              </div>
              <motion.div
                animate={{ rotate: pulseAnimation ? 360 : 0 }}
                transition={{ duration: 2 }}
                className="p-3 bg-white/20 rounded-full"
              >
                <Zap className="h-8 w-8" />
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Health Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {healthMetrics.map((metric, index) => (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-all duration-300 border-0 bg-white/60 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <metric.icon className={`h-5 w-5 ${metric.color}`} />
                  <Badge 
                    variant="secondary" 
                    className={`${getStatusColor(metric.status)} text-white text-xs px-2 py-1`}
                  >
                    {metric.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-slate-600 mb-1">{metric.title}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-slate-800">
                      {metric.value.toLocaleString()}
                    </span>
                    <span className="text-xs text-slate-500">{metric.unit}</span>
                  </div>
                  <div className="flex items-center mt-2">
                    <TrendingUp className={`h-3 w-3 mr-1 ${metric.trend > 0 ? 'text-green-500' : 'text-red-500'}`} />
                    <span className={`text-xs ${metric.trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {metric.trend > 0 ? '+' : ''}{metric.trend}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <Card className="border-0 bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
            <CardDescription>Jump into your wellness journey</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { icon: Activity, label: 'Start Workout', color: 'bg-blue-500' },
                { icon: Utensils, label: 'Log Meal', color: 'bg-green-500' },
                { icon: Brain, label: 'Meditate', color: 'bg-purple-500' },
                { icon: Target, label: 'Set Goal', color: 'bg-orange-500' }
              ].map((action, _index) => (
                <motion.div
                  key={action.label}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    variant="outline" 
                    className="h-20 w-full flex flex-col items-center justify-center space-y-2 border-0 bg-white/80 hover:bg-white transition-all duration-300"
                  >
                    <div className={`p-2 rounded-full ${action.color} text-white`}>
                      <action.icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-medium text-slate-700">{action.label}</span>
                  </Button>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Weekly Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <Card className="border-0 bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">This Week's Progress</CardTitle>
            <CardDescription>You're crushing your goals!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: 'Workouts Completed', progress: 85, target: '6/7 days' },
              { label: 'Nutrition Goals', progress: 92, target: '1,847/2,000 cal' },
              { label: 'Sleep Quality', progress: 78, target: '7.2/8 hrs avg' },
              { label: 'Mindfulness', progress: 65, target: '13/20 min daily' }
            ].map((item, index) => (
              <div key={item.label} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-slate-700">{item.label}</span>
                  <span className="text-slate-500">{item.target}</span>
                </div>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1, delay: 1 + index * 0.2 }}
                >
                  <Progress 
                    value={item.progress} 
                    className="h-2 bg-slate-200"
                  />
                </motion.div>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default HealthDashboard;
