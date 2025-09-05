import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Brain, Heart, Smile, Frown, Meh, Sun, Cloud, CloudRain, Play, Pause, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface MoodEntry {
  id: string;
  mood: 'great' | 'good' | 'okay' | 'sad' | 'stressed';
  intensity: number;
  note: string;
  timestamp: string;
}

interface MeditationSession {
  id: string;
  title: string;
  duration: number;
  type: 'breathing' | 'mindfulness' | 'sleep' | 'focus';
  description: string;
  instructor: string;
}

const MentalHealthHub = () => {
  const [currentMood, setCurrentMood] = useState<'great' | 'good' | 'okay' | 'sad' | 'stressed'>('good');
  const [activeMeditation, setActiveMeditation] = useState<MeditationSession | null>(null);
  const [meditationTimer, setMeditationTimer] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && activeMeditation) {
      interval = setInterval(() => {
        setMeditationTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeMeditation]);

  useEffect(() => {
    if (activeMeditation?.type === 'breathing') {
      const breathingInterval = setInterval(() => {
        setBreathingPhase(prev => {
          if (prev === 'inhale') return 'hold';
          if (prev === 'hold') return 'exhale';
          return 'inhale';
        });
      }, 4000);
      return () => clearInterval(breathingInterval);
    }
  }, [activeMeditation]);

  const moodHistory: MoodEntry[] = [
    {
      id: '1',
      mood: 'good',
      intensity: 7,
      note: 'Productive day at work',
      timestamp: '2024-08-24 09:30'
    },
    {
      id: '2',
      mood: 'great',
      intensity: 9,
      note: 'Had a great workout this morning',
      timestamp: '2024-08-23 18:45'
    },
    {
      id: '3',
      mood: 'okay',
      intensity: 5,
      note: 'Feeling a bit tired',
      timestamp: '2024-08-23 14:20'
    },
    {
      id: '4',
      mood: 'stressed',
      intensity: 6,
      note: 'Deadline pressure',
      timestamp: '2024-08-22 16:30'
    }
  ];

  const meditationSessions: MeditationSession[] = [
    {
      id: '1',
      title: 'Morning Mindfulness',
      duration: 10,
      type: 'mindfulness',
      description: 'Start your day with calm awareness',
      instructor: 'Sarah Chen'
    },
    {
      id: '2',
      title: 'Breathe & Focus',
      duration: 5,
      type: 'breathing',
      description: 'Quick breathing exercise for instant calm',
      instructor: 'Alex Rivera'
    },
    {
      id: '3',
      title: 'Deep Sleep Journey',
      duration: 20,
      type: 'sleep',
      description: 'Guided meditation for restful sleep',
      instructor: 'Maya Thompson'
    },
    {
      id: '4',
      title: 'Laser Focus',
      duration: 15,
      type: 'focus',
      description: 'Enhance concentration and mental clarity',
      instructor: 'David Kim'
    }
  ];

  const moodIcons = {
    great: { icon: Sun, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    good: { icon: Smile, color: 'text-green-500', bg: 'bg-green-50' },
    okay: { icon: Meh, color: 'text-blue-500', bg: 'bg-blue-50' },
    sad: { icon: Frown, color: 'text-gray-500', bg: 'bg-gray-50' },
    stressed: { icon: CloudRain, color: 'text-red-500', bg: 'bg-red-50' }
  };

  const meditationTypes = {
    breathing: { color: 'bg-blue-500', label: 'Breathing' },
    mindfulness: { color: 'bg-green-500', label: 'Mindfulness' },
    sleep: { color: 'bg-purple-500', label: 'Sleep' },
    focus: { color: 'bg-orange-500', label: 'Focus' }
  };

  const startMeditation = (session: MeditationSession) => {
    setActiveMeditation(session);
    setIsPlaying(true);
    setMeditationTimer(0);
  };

  const pauseMeditation = () => {
    setIsPlaying(!isPlaying);
  };

  const resetMeditation = () => {
    setIsPlaying(false);
    setActiveMeditation(null);
    setMeditationTimer(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getBreathingInstructions = () => {
    switch (breathingPhase) {
      case 'inhale': return 'Breathe In...';
      case 'hold': return 'Hold...';
      case 'exhale': return 'Breathe Out...';
    }
  };

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Mental Health Hub
          </h1>
          <p className="text-slate-600 mt-1">Your mindfulness and emotional wellness companion</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-violet-600">47</div>
            <div className="text-xs text-slate-500">Days Streak</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">12</div>
            <div className="text-xs text-slate-500">Sessions</div>
          </div>
        </div>
      </motion.div>

      {/* Active Meditation Session */}
      <AnimatePresence>
        {activeMeditation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 text-white border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="text-center space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{activeMeditation.title}</h3>
                    <p className="text-violet-100">{activeMeditation.description}</p>
                  </div>

                  {activeMeditation.type === 'breathing' && (
                    <motion.div
                      animate={{ 
                        scale: breathingPhase === 'inhale' ? 1.2 : breathingPhase === 'hold' ? 1.2 : 0.8,
                        opacity: breathingPhase === 'hold' ? 0.8 : 1
                      }}
                      transition={{ duration: 4, ease: "easeInOut" }}
                      className="w-32 h-32 mx-auto bg-white/20 rounded-full flex items-center justify-center"
                    >
                      <Brain className="h-16 w-16" />
                    </motion.div>
                  )}

                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold mb-2">{formatTime(meditationTimer)}</div>
                      {activeMeditation.type === 'breathing' && (
                        <div className="text-lg font-medium">{getBreathingInstructions()}</div>
                      )}
                    </div>

                    <Progress 
                      value={(meditationTimer / (activeMeditation.duration * 60)) * 100} 
                      className="h-2 bg-white/30"
                    />

                    <div className="flex items-center justify-center space-x-4">
                      <Button
                        onClick={pauseMeditation}
                        variant="secondary"
                        className="bg-white/20 hover:bg-white/30 text-white border-0"
                      >
                        {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                      </Button>
                      <Button
                        onClick={resetMeditation}
                        variant="secondary"
                        className="bg-white/20 hover:bg-white/30 text-white border-0"
                      >
                        <RotateCcw className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Current Mood Check-in */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <Card className="border-0 bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">How are you feeling today?</CardTitle>
            <CardDescription>Track your emotional wellness</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center space-x-4 mb-6">
              {Object.entries(moodIcons).map(([mood, config]) => (
                <motion.button
                  key={mood}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentMood(mood as 'great' | 'good' | 'okay' | 'sad' | 'stressed')}
                  className={`p-4 rounded-full transition-all duration-200 ${
                    currentMood === mood 
                      ? `${config.bg} ring-2 ring-offset-2 ring-violet-500` 
                      : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <config.icon className={`h-8 w-8 ${config.color}`} />
                </motion.button>
              ))}
            </div>
            
            <div className="text-center">
              <Button className="bg-gradient-to-r from-violet-500 to-purple-500 text-white">
                Log Current Mood
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Meditation Library and Mood History */}
      <Tabs defaultValue="meditations" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="meditations">Meditations</TabsTrigger>
          <TabsTrigger value="mood-history">Mood History</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="meditations" className="space-y-4">
          <div className="grid gap-4">
            {meditationSessions.map((session, index) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-all duration-300 border-0 bg-white/60 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-800">{session.title}</h3>
                        <p className="text-sm text-slate-600">by {session.instructor}</p>
                      </div>
                      <Badge 
                        className={`${meditationTypes[session.type].color} text-white px-3 py-1`}
                      >
                        {meditationTypes[session.type].label}
                      </Badge>
                    </div>

                    <p className="text-slate-600 mb-4">{session.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-slate-500">
                        <span>{session.duration} minutes</span>
                        <span>•</span>
                        <span>{session.type}</span>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button 
                          onClick={() => startMeditation(session)}
                          className="bg-gradient-to-r from-violet-500 to-purple-500 text-white"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Start Session
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="mood-history">
          <Card className="border-0 bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Recent Mood Entries</CardTitle>
              <CardDescription>Track your emotional patterns over time</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {moodHistory.map((entry, index) => {
                const MoodIcon = moodIcons[entry.mood].icon;
                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center space-x-4 bg-white/80 rounded-lg p-4"
                  >
                    <div className={`p-3 rounded-full ${moodIcons[entry.mood].bg}`}>
                      <MoodIcon className={`h-6 w-6 ${moodIcons[entry.mood].color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-slate-800 capitalize">{entry.mood}</span>
                        <Badge variant="secondary" className="text-xs">
                          {entry.intensity}/10
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600">{entry.note}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        {new Date(entry.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights">
          <Card className="border-0 bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Mental Health Insights</CardTitle>
              <CardDescription>AI-powered analysis of your emotional wellbeing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  title: 'Mood Patterns',
                  insight: 'Your mood tends to be highest in the morning. Consider scheduling important tasks early.',
                  icon: Heart,
                  color: 'text-pink-500'
                },
                {
                  title: 'Stress Management',
                  insight: 'Meditation sessions have reduced your stress levels by 23% this week.',
                  icon: Brain,
                  color: 'text-purple-500'
                },
                {
                  title: 'Sleep Connection',
                  insight: 'Better sleep quality correlates with improved mood scores the next day.',
                  icon: Cloud,
                  color: 'text-blue-500'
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
      </Tabs>
    </div>
  );
};

export default MentalHealthHub;