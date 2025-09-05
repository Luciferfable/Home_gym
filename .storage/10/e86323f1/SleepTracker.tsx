import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Moon, Sun, Clock, TrendingUp, Zap, Shield, Brain, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface SleepData {
  date: string;
  bedtime: string;
  wakeTime: string;
  duration: number;
  quality: number;
  deepSleep: number;
  remSleep: number;
  lightSleep: number;
}

const SleepTracker = () => {
  const [sleepAnimation, setSleepAnimation] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSleepAnimation(prev => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const lastNight: SleepData = {
    date: '2024-08-23',
    bedtime: '11:15 PM',
    wakeTime: '7:30 AM',
    duration: 8.25,
    quality: 87,
    deepSleep: 1.8,
    remSleep: 2.1,
    lightSleep: 4.35
  };

  const weeklyData: SleepData[] = [
    {
      date: '2024-08-17',
      bedtime: '11:30 PM',
      wakeTime: '7:45 AM',
      duration: 8.25,
      quality: 82,
      deepSleep: 1.7,
      remSleep: 2.0,
      lightSleep: 4.55
    },
    {
      date: '2024-08-18',
      bedtime: '11:00 PM',
      wakeTime: '7:15 AM',
      duration: 8.25,
      quality: 89,
      deepSleep: 2.1,
      remSleep: 2.2,
      lightSleep: 3.95
    },
    {
      date: '2024-08-19',
      bedtime: '11:45 PM',
      wakeTime: '7:30 AM',
      duration: 7.75,
      quality: 75,
      deepSleep: 1.5,
      remSleep: 1.8,
      lightSleep: 4.45
    },
    {
      date: '2024-08-20',
      bedtime: '10:30 PM',
      wakeTime: '7:00 AM',
      duration: 8.5,
      quality: 93,
      deepSleep: 2.3,
      remSleep: 2.4,
      lightSleep: 3.8
    },
    {
      date: '2024-08-21',
      bedtime: '11:20 PM',
      wakeTime: '7:45 AM',
      duration: 8.42,
      quality: 85,
      deepSleep: 1.9,
      remSleep: 2.1,
      lightSleep: 4.42
    },
    {
      date: '2024-08-22',
      bedtime: '11:00 PM',
      wakeTime: '7:30 AM',
      duration: 8.5,
      quality: 88,
      deepSleep: 2.0,
      remSleep: 2.3,
      lightSleep: 4.2
    },
    lastNight
  ];

  const sleepTips = [
    {
      title: 'Optimal Sleep Environment',
      description: 'Keep your room between 65-68°F for better sleep quality',
      icon: Shield,
      color: 'text-blue-500'
    },
    {
      title: 'Wind Down Routine',
      description: 'Start dimming lights 1 hour before your target bedtime',
      icon: Moon,
      color: 'text-purple-500'
    },
    {
      title: 'Morning Light Exposure',
      description: 'Get 10-15 minutes of sunlight within 30 minutes of waking',
      icon: Sun,
      color: 'text-yellow-500'
    },
    {
      title: 'Consistency is Key',
      description: 'Try to maintain the same sleep schedule even on weekends',
      icon: Clock,
      color: 'text-green-500'
    }
  ];

  const getQualityColor = (quality: number) => {
    if (quality >= 85) return 'text-green-500 bg-green-50';
    if (quality >= 70) return 'text-blue-500 bg-blue-50';
    if (quality >= 60) return 'text-yellow-500 bg-yellow-50';
    return 'text-red-500 bg-red-50';
  };

  const formatHours = (hours: number) => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}h ${m}m`;
  };

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Sleep Tracker
          </h1>
          <p className="text-slate-600 mt-1">Optimize your rest for peak performance</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-600">{formatHours(lastNight.duration)}</div>
            <div className="text-xs text-slate-500">Last Night</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{lastNight.quality}%</div>
            <div className="text-xs text-slate-500">Quality</div>
          </div>
        </div>
      </motion.div>

      {/* Sleep Quality Overview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <Card className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold mb-2">Last Night's Sleep</h3>
                <p className="text-indigo-100">
                  {lastNight.bedtime} - {lastNight.wakeTime}
                </p>
              </div>
              <motion.div
                animate={{ 
                  scale: sleepAnimation ? 1.1 : 1,
                  rotate: sleepAnimation ? 5 : 0 
                }}
                transition={{ duration: 0.5 }}
                className="p-4 bg-white/20 rounded-full"
              >
                <Moon className="h-10 w-10" />
              </motion.div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white/20 rounded-lg p-4">
                <div className="text-sm font-medium mb-1">Total Sleep</div>
                <div className="text-2xl font-bold">{formatHours(lastNight.duration)}</div>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <div className="text-sm font-medium mb-1">Sleep Quality</div>
                <div className="text-2xl font-bold">{lastNight.quality}%</div>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <div className="text-sm font-medium mb-1">Deep Sleep</div>
                <div className="text-2xl font-bold">{formatHours(lastNight.deepSleep)}</div>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <div className="text-sm font-medium mb-1">REM Sleep</div>
                <div className="text-2xl font-bold">{formatHours(lastNight.remSleep)}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Sleep Phases Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Card className="border-0 bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">Sleep Phases Breakdown</CardTitle>
            <CardDescription>Distribution of your sleep stages</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { 
                  name: 'Light Sleep', 
                  duration: lastNight.lightSleep, 
                  percentage: (lastNight.lightSleep / lastNight.duration) * 100,
                  color: 'bg-blue-500',
                  description: 'Transition between wake and deep sleep'
                },
                { 
                  name: 'Deep Sleep', 
                  duration: lastNight.deepSleep, 
                  percentage: (lastNight.deepSleep / lastNight.duration) * 100,
                  color: 'bg-indigo-500',
                  description: 'Physical recovery and growth hormone release'
                },
                { 
                  name: 'REM Sleep', 
                  duration: lastNight.remSleep, 
                  percentage: (lastNight.remSleep / lastNight.duration) * 100,
                  color: 'bg-purple-500',
                  description: 'Memory consolidation and dreaming'
                }
              ].map((phase, index) => (
                <div key={phase.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-medium text-slate-800">{phase.name}</span>
                      <p className="text-xs text-slate-500">{phase.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-slate-700">{formatHours(phase.duration)}</div>
                      <div className="text-xs text-slate-500">{phase.percentage.toFixed(1)}%</div>
                    </div>
                  </div>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                  >
                    <Progress 
                      value={phase.percentage} 
                      className={`h-3 bg-slate-200`}
                    />
                  </motion.div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Weekly Trends and Tips */}
      <Tabs defaultValue="trends" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="trends">Weekly Trends</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
          <TabsTrigger value="tips">Sleep Tips</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-4">
          <Card className="border-0 bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Sleep History</CardTitle>
              <CardDescription>Your sleep patterns over the past week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {weeklyData.map((day, index) => (
                  <motion.div
                    key={day.date}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center justify-between bg-white/80 rounded-lg p-4"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <div className="text-xs text-slate-500">
                          {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                        </div>
                        <div className="text-sm font-medium">
                          {new Date(day.date).getDate()}
                        </div>
                      </div>
                      <div>
                        <div className="font-medium text-slate-800">
                          {formatHours(day.duration)}
                        </div>
                        <div className="text-xs text-slate-500">
                          {day.bedtime} - {day.wakeTime}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge 
                        variant="secondary" 
                        className={`${getQualityColor(day.quality)} px-3 py-1`}
                      >
                        {day.quality}%
                      </Badge>
                      <TrendingUp className="h-4 w-4 text-slate-400" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights">
          <Card className="border-0 bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">AI Sleep Insights</CardTitle>
              <CardDescription>Personalized analysis of your sleep patterns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  title: 'Sleep Consistency',
                  insight: 'Your bedtime varies by 45 minutes. Try to sleep within a 30-minute window.',
                  icon: Clock,
                  color: 'text-yellow-500'
                },
                {
                  title: 'Deep Sleep Quality',
                  insight: 'Excellent deep sleep duration! This supports physical recovery.',
                  icon: Heart,
                  color: 'text-green-500'
                },
                {
                  title: 'REM Sleep',
                  insight: 'Your REM sleep is optimal for memory consolidation and learning.',
                  icon: Brain,
                  color: 'text-purple-500'
                }
              ].map((insight, index) => (
                <motion.div
                  key={insight.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start space-x-4 bg-white/80 rounded-lg p-4"
                >
                  <div className={`p-2 rounded-full bg-white ${insight.color}`}>
                    <insight.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">{insight.title}</h4>
                    <p className="text-sm text-slate-600">{insight.insight}</p>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tips">
          <Card className="border-0 bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Personalized Sleep Tips</CardTitle>
              <CardDescription>Science-backed recommendations for better sleep</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {sleepTips.map((tip, index) => (
                  <motion.div
                    key={tip.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start space-x-4 bg-white/80 rounded-lg p-4"
                  >
                    <div className={`p-2 rounded-full bg-white ${tip.color}`}>
                      <tip.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">{tip.title}</h4>
                      <p className="text-sm text-slate-600">{tip.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SleepTracker;