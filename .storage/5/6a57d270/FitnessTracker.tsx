import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, Pause, RotateCcw, Trophy, Flame, Target, Clock, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Workout {
  id: string;
  name: string;
  duration: number;
  calories: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  type: string;
  exercises: Exercise[];
}

interface Exercise {
  name: string;
  duration: number;
  reps?: number;
  sets?: number;
}

const FitnessTracker = () => {
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [workoutTime, setWorkoutTime] = useState(0);

  const workouts: Workout[] = [
    {
      id: '1',
      name: 'Morning Energy Boost',
      duration: 15,
      calories: 120,
      difficulty: 'Beginner',
      type: 'HIIT',
      exercises: [
        { name: 'Jumping Jacks', duration: 30, reps: 30 },
        { name: 'Push-ups', duration: 30, reps: 15 },
        { name: 'Squats', duration: 30, reps: 20 },
        { name: 'Plank', duration: 30 },
        { name: 'Mountain Climbers', duration: 30, reps: 20 }
      ]
    },
    {
      id: '2',
      name: 'Strength Builder',
      duration: 30,
      calories: 250,
      difficulty: 'Intermediate',
      type: 'Strength',
      exercises: [
        { name: 'Deadlifts', duration: 45, sets: 3, reps: 12 },
        { name: 'Bench Press', duration: 45, sets: 3, reps: 10 },
        { name: 'Squats', duration: 45, sets: 3, reps: 15 },
        { name: 'Pull-ups', duration: 45, sets: 3, reps: 8 },
        { name: 'Shoulder Press', duration: 45, sets: 3, reps: 12 }
      ]
    },
    {
      id: '3',
      name: 'Cardio Burn',
      duration: 25,
      calories: 200,
      difficulty: 'Advanced',
      type: 'Cardio',
      exercises: [
        { name: 'Burpees', duration: 40, reps: 15 },
        { name: 'High Knees', duration: 40, reps: 40 },
        { name: 'Jump Squats', duration: 40, reps: 20 },
        { name: 'Sprint Intervals', duration: 60 },
        { name: 'Cool Down Jog', duration: 120 }
      ]
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isWorkoutActive && activeWorkout) {
      interval = setInterval(() => {
        setWorkoutTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isWorkoutActive, activeWorkout]);

  const startWorkout = (workout: Workout) => {
    setActiveWorkout(workout);
    setIsWorkoutActive(true);
    setCurrentExercise(0);
    setWorkoutTime(0);
  };

  const pauseWorkout = () => {
    setIsWorkoutActive(!isWorkoutActive);
  };

  const resetWorkout = () => {
    setIsWorkoutActive(false);
    setActiveWorkout(null);
    setCurrentExercise(0);
    setWorkoutTime(0);
  };

  const nextExercise = () => {
    if (activeWorkout && currentExercise < activeWorkout.exercises.length - 1) {
      setCurrentExercise(prev => prev + 1);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-500';
      case 'Intermediate': return 'bg-yellow-500';
      case 'Advanced': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Fitness Tracker
          </h1>
          <p className="text-slate-600 mt-1">Your AI-powered personal trainer</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">247</div>
            <div className="text-xs text-slate-500">Cal Today</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">12</div>
            <div className="text-xs text-slate-500">Workouts</div>
          </div>
        </div>
      </motion.div>

      {/* Active Workout */}
      <AnimatePresence>
        {activeWorkout && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{activeWorkout.name}</h3>
                    <p className="text-orange-100">
                      Exercise {currentExercise + 1} of {activeWorkout.exercises.length}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{formatTime(workoutTime)}</div>
                    <div className="text-sm text-orange-100">Elapsed Time</div>
                  </div>
                </div>

                <div className="bg-white/20 rounded-lg p-4 mb-4">
                  <h4 className="text-lg font-semibold mb-2">
                    {activeWorkout.exercises[currentExercise].name}
                  </h4>
                  <div className="flex items-center space-x-4 text-sm">
                    {activeWorkout.exercises[currentExercise].duration && (
                      <span>⏱️ {activeWorkout.exercises[currentExercise].duration}s</span>
                    )}
                    {activeWorkout.exercises[currentExercise].reps && (
                      <span>🔄 {activeWorkout.exercises[currentExercise].reps} reps</span>
                    )}
                    {activeWorkout.exercises[currentExercise].sets && (
                      <span>📊 {activeWorkout.exercises[currentExercise].sets} sets</span>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <Progress 
                    value={(currentExercise / activeWorkout.exercises.length) * 100} 
                    className="h-2 bg-white/30"
                  />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      <Button
                        onClick={pauseWorkout}
                        variant="secondary"
                        size="sm"
                        className="bg-white/20 hover:bg-white/30 text-white border-0"
                      >
                        {isWorkoutActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </Button>
                      <Button
                        onClick={resetWorkout}
                        variant="secondary"
                        size="sm"
                        className="bg-white/20 hover:bg-white/30 text-white border-0"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      onClick={nextExercise}
                      disabled={currentExercise >= activeWorkout.exercises.length - 1}
                      variant="secondary"
                      size="sm"
                      className="bg-white text-red-500 hover:bg-white/90"
                    >
                      Next Exercise
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Workout Library */}
      <Tabs defaultValue="recommended" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="recommended">Recommended</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
          <TabsTrigger value="custom">Custom</TabsTrigger>
        </TabsList>

        <TabsContent value="recommended" className="space-y-4">
          <div className="grid gap-4">
            {workouts.map((workout, index) => (
              <motion.div
                key={workout.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-all duration-300 border-0 bg-white/60 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-800">{workout.name}</h3>
                        <p className="text-sm text-slate-600">{workout.type} • {workout.exercises.length} exercises</p>
                      </div>
                      <Badge 
                        className={`${getDifficultyColor(workout.difficulty)} text-white px-3 py-1`}
                      >
                        {workout.difficulty}
                      </Badge>
                    </div>

                    <div className="flex items-center space-x-6 mb-4 text-sm text-slate-600">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{workout.duration} min</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Flame className="h-4 w-4" />
                        <span>{workout.calories} cal</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Target className="h-4 w-4" />
                        <span>{workout.exercises.length} exercises</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex space-x-2">
                        {workout.exercises.slice(0, 3).map((exercise, idx) => (
                          <span key={idx} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                            {exercise.name}
                          </span>
                        ))}
                        {workout.exercises.length > 3 && (
                          <span className="text-xs text-slate-500">+{workout.exercises.length - 3} more</span>
                        )}
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button 
                          onClick={() => startWorkout(workout)}
                          className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Start Workout
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="favorites">
          <Card className="border-0 bg-white/60 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <Trophy className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-600 mb-2">No Favorites Yet</h3>
              <p className="text-slate-500">Heart your favorite workouts to see them here</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="custom">
          <Card className="border-0 bg-white/60 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <Zap className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-600 mb-2">Create Custom Workouts</h3>
              <p className="text-slate-500 mb-4">Build personalized routines with AI assistance</p>
              <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white">
                Create Workout
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FitnessTracker;