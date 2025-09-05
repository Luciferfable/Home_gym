import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Apple, Coffee, Utensils, Plus, Camera, Zap, Target, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface NutrientInfo {
  current: number;
  target: number;
  unit: string;
  color: string;
}

interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  time: string;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

const NutritionManager = () => {
  const [selectedMeal, setSelectedMeal] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [searchQuery, setSearchQuery] = useState('');

  const nutrients: Record<string, NutrientInfo> = {
    calories: { current: 1847, target: 2000, unit: 'kcal', color: 'bg-blue-500' },
    protein: { current: 89, target: 120, unit: 'g', color: 'bg-red-500' },
    carbs: { current: 156, target: 200, unit: 'g', color: 'bg-yellow-500' },
    fat: { current: 67, target: 80, unit: 'g', color: 'bg-green-500' }
  };

  const todaysMeals: FoodItem[] = [
    {
      id: '1',
      name: 'Greek Yogurt with Berries',
      calories: 180,
      protein: 15,
      carbs: 20,
      fat: 5,
      time: '8:30 AM',
      category: 'breakfast'
    },
    {
      id: '2',
      name: 'Avocado Toast',
      calories: 320,
      protein: 12,
      carbs: 35,
      fat: 18,
      time: '8:45 AM',
      category: 'breakfast'
    },
    {
      id: '3',
      name: 'Grilled Chicken Salad',
      calories: 450,
      protein: 35,
      carbs: 15,
      fat: 25,
      time: '12:30 PM',
      category: 'lunch'
    },
    {
      id: '4',
      name: 'Mixed Nuts',
      calories: 200,
      protein: 6,
      carbs: 8,
      fat: 18,
      time: '3:15 PM',
      category: 'snack'
    },
    {
      id: '5',
      name: 'Salmon with Quinoa',
      calories: 520,
      protein: 40,
      carbs: 45,
      fat: 20,
      time: '7:00 PM',
      category: 'dinner'
    }
  ];

  const mealCategories = [
    { key: 'breakfast', label: 'Breakfast', icon: Coffee, color: 'text-yellow-600' },
    { key: 'lunch', label: 'Lunch', icon: Utensils, color: 'text-green-600' },
    { key: 'dinner', label: 'Dinner', icon: Apple, color: 'text-purple-600' },
    { key: 'snack', label: 'Snacks', icon: Zap, color: 'text-orange-600' }
  ];

  const getMealCalories = (category: string) => {
    return todaysMeals
      .filter(meal => meal.category === category)
      .reduce((total, meal) => total + meal.calories, 0);
  };

  const suggestedFoods = [
    { name: 'Protein Smoothie', calories: 250, protein: 25, carbs: 15, fat: 8 },
    { name: 'Grilled Vegetables', calories: 120, protein: 4, carbs: 18, fat: 5 },
    { name: 'Brown Rice Bowl', calories: 180, protein: 6, carbs: 35, fat: 3 },
    { name: 'Almonds (1 oz)', calories: 160, protein: 6, carbs: 6, fat: 14 }
  ];

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Nutrition Manager
          </h1>
          <p className="text-slate-600 mt-1">AI-powered meal planning and tracking</p>
        </div>
        <div className="flex space-x-2">
          <Button size="sm" variant="outline" className="bg-white/60">
            <Camera className="h-4 w-4 mr-2" />
            Scan Food
          </Button>
          <Button size="sm" className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
            <Plus className="h-4 w-4 mr-2" />
            Add Food
          </Button>
        </div>
      </motion.div>

      {/* Daily Overview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <Card className="bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 text-white border-0 shadow-xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold mb-1">Today's Nutrition</h3>
                <p className="text-emerald-100">You're 153 calories away from your goal</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">92%</div>
                <div className="text-sm text-emerald-100">Goal Progress</div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(nutrients).map(([key, nutrient]) => (
                <div key={key} className="bg-white/20 rounded-lg p-3">
                  <div className="text-sm font-medium capitalize mb-1">{key}</div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xl font-bold">{nutrient.current}</span>
                    <span className="text-xs text-emerald-100">/ {nutrient.target} {nutrient.unit}</span>
                  </div>
                  <Progress 
                    value={(nutrient.current / nutrient.target) * 100} 
                    className="h-1 bg-white/30"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Meal Categories */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {mealCategories.map((category, index) => (
          <motion.div
            key={category.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-all duration-300 border-0 bg-white/60 backdrop-blur-sm cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <category.icon className={`h-6 w-6 ${category.color}`} />
                  <Badge variant="secondary" className="text-xs">
                    {todaysMeals.filter(meal => meal.category === category.key).length} items
                  </Badge>
                </div>
                <div>
                  <p className="font-medium text-slate-800 mb-1">{category.label}</p>
                  <p className="text-2xl font-bold text-slate-700">
                    {getMealCalories(category.key)}
                  </p>
                  <p className="text-xs text-slate-500">calories</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Meal Log */}
      <Tabs defaultValue="log" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="log">Meal Log</TabsTrigger>
          <TabsTrigger value="suggestions">AI Suggestions</TabsTrigger>
          <TabsTrigger value="recipes">Recipes</TabsTrigger>
        </TabsList>

        <TabsContent value="log" className="space-y-4">
          <Card className="border-0 bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Today's Meals</CardTitle>
              <CardDescription>Track everything you eat and drink</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mealCategories.map(category => (
                <div key={category.key} className="space-y-2">
                  <div className="flex items-center space-x-2 mb-3">
                    <category.icon className={`h-5 w-5 ${category.color}`} />
                    <h4 className="font-semibold text-slate-800">{category.label}</h4>
                    <span className="text-sm text-slate-500">
                      {getMealCalories(category.key)} cal
                    </span>
                  </div>
                  
                  {todaysMeals
                    .filter(meal => meal.category === category.key)
                    .map((meal, index) => (
                      <motion.div
                        key={meal.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center justify-between bg-white/80 rounded-lg p-3"
                      >
                        <div>
                          <p className="font-medium text-slate-800">{meal.name}</p>
                          <p className="text-sm text-slate-600">
                            {meal.calories} cal • P: {meal.protein}g • C: {meal.carbs}g • F: {meal.fat}g
                          </p>
                          <p className="text-xs text-slate-500">{meal.time}</p>
                        </div>
                        <div className="text-right">
                          <Button size="sm" variant="ghost" className="text-slate-400 hover:text-slate-600">
                            Edit
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  
                  {todaysMeals.filter(meal => meal.category === category.key).length === 0 && (
                    <div className="text-center py-4 text-slate-500">
                      <p className="text-sm">No meals logged for {category.label.toLowerCase()}</p>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suggestions">
          <Card className="border-0 bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">AI Nutrition Suggestions</CardTitle>
              <CardDescription>Personalized recommendations based on your goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {suggestedFoods.map((food, index) => (
                  <motion.div
                    key={food.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center justify-between bg-white/80 rounded-lg p-4"
                  >
                    <div>
                      <p className="font-medium text-slate-800">{food.name}</p>
                      <p className="text-sm text-slate-600">
                        {food.calories} cal • P: {food.protein}g • C: {food.carbs}g • F: {food.fat}g
                      </p>
                    </div>
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recipes">
          <Card className="border-0 bg-white/60 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <Target className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-600 mb-2">Smart Recipe Generator</h3>
              <p className="text-slate-500 mb-4">Get personalized recipes based on your nutrition goals</p>
              <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                Generate Recipes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default NutritionManager;