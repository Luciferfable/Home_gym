import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageCircle, Mic, Send, Bot, User, Zap, Heart, Brain, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestions?: string[];
}

interface HealthInsight {
  type: 'fitness' | 'nutrition' | 'sleep' | 'mental';
  title: string;
  message: string;
  action?: string;
  icon: any;
  color: string;
}

const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Hello! I'm your AI health companion. I've analyzed your recent data and noticed you've been doing great with your fitness goals! How can I help you today?",
      timestamp: new Date().toISOString(),
      suggestions: [
        "What should I eat for lunch?",
        "How can I improve my sleep?",
        "Show me today's health summary",
        "Plan my workout routine"
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const healthInsights: HealthInsight[] = [
    {
      type: 'fitness',
      title: 'Workout Streak',
      message: 'You\'re on a 5-day workout streak! Keep it up to reach your weekly goal.',
      action: 'Start Today\'s Workout',
      icon: Activity,
      color: 'text-orange-500'
    },
    {
      type: 'nutrition',
      title: 'Hydration Reminder',
      message: 'You\'ve had 4 glasses of water today. Aim for 8 glasses for optimal hydration.',
      action: 'Log Water Intake',
      icon: Heart,
      color: 'text-blue-500'
    },
    {
      type: 'sleep',
      title: 'Sleep Quality',
      message: 'Your sleep quality improved by 12% this week. Great progress!',
      icon: Brain,
      color: 'text-purple-500'
    },
    {
      type: 'mental',
      title: 'Stress Levels',
      message: 'Your stress levels are lower today. Consider a mindfulness session to maintain this.',
      action: 'Start Meditation',
      icon: Zap,
      color: 'text-green-500'
    }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): Message => {
    const responses = {
      nutrition: {
        content: "Based on your current nutrition goals and today's intake, I recommend a balanced lunch with lean protein, complex carbs, and healthy fats. How about grilled chicken with quinoa and roasted vegetables?",
        suggestions: ["Show me the recipe", "Log this meal", "What about alternatives?", "Check my macro goals"]
      },
      sleep: {
        content: "To improve your sleep quality, I suggest establishing a consistent bedtime routine. Your data shows you sleep best when you go to bed before 11 PM. Would you like me to create a personalized sleep plan?",
        suggestions: ["Create sleep plan", "Set bedtime reminder", "Show sleep trends", "Relaxation exercises"]
      },
      workout: {
        content: "Perfect timing! Based on your fitness level and recent activities, I recommend a 30-minute HIIT session today. This will help you maintain your excellent workout streak.",
        suggestions: ["Start HIIT workout", "Choose different workout", "Check workout history", "Set fitness goals"]
      },
      summary: {
        content: "Here's your health summary for today: You're 85% towards your step goal, sleep quality was excellent last night, and you've maintained great nutrition habits. Your overall health score is 92/100!",
        suggestions: ["Detailed breakdown", "Weekly comparison", "Set new goals", "Share progress"]
      }
    };

    const input = userInput.toLowerCase();
    let response = responses.summary;

    if (input.includes('eat') || input.includes('lunch') || input.includes('food')) {
      response = responses.nutrition;
    } else if (input.includes('sleep') || input.includes('rest')) {
      response = responses.sleep;
    } else if (input.includes('workout') || input.includes('exercise') || input.includes('fitness')) {
      response = responses.workout;
    }

    return {
      id: Date.now().toString(),
      type: 'assistant',
      content: response.content,
      timestamp: new Date().toISOString(),
      suggestions: response.suggestions
    };
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  const startVoiceInput = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setInputMessage("How can I improve my sleep quality?");
    }, 2000);
  };

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
            AI Health Assistant
          </h1>
          <p className="text-slate-600 mt-1">Your personal health companion</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-slate-600">AI Online</span>
        </div>
      </motion.div>

      {/* Health Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <Card className="border-0 bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">Today's AI Insights</CardTitle>
            <CardDescription>Personalized recommendations based on your health data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {healthInsights.map((insight, index) => (
                <motion.div
                  key={insight.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start space-x-3 bg-white/80 rounded-lg p-4"
                >
                  <div className={`p-2 rounded-full bg-white ${insight.color}`}>
                    <insight.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-800 mb-1">{insight.title}</h4>
                    <p className="text-sm text-slate-600 mb-2">{insight.message}</p>
                    {insight.action && (
                      <Button size="sm" variant="outline" className="text-xs">
                        {insight.action}
                      </Button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Chat Interface */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Card className="border-0 bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center space-x-2">
              <MessageCircle className="h-5 w-5" />
              <span>Chat with AI</span>
            </CardTitle>
            <CardDescription>Ask questions about your health, get personalized advice</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80 overflow-y-auto space-y-4 mb-4 pr-2">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-start space-x-3 ${
                      message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    <Avatar className="h-8 w-8">
                      {message.type === 'assistant' ? (
                        <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white">
                          <Bot className="h-4 w-4" />
                        </AvatarFallback>
                      ) : (
                        <AvatarFallback className="bg-gradient-to-br from-gray-500 to-slate-500 text-white">
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <div className={`flex-1 ${message.type === 'user' ? 'text-right' : ''}`}>
                      <div
                        className={`inline-block p-3 rounded-lg max-w-md ${
                          message.type === 'user'
                            ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'
                            : 'bg-white/90 text-slate-800'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                      {message.suggestions && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {message.suggestions.map((suggestion, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              size="sm"
                              className="text-xs bg-white/80 hover:bg-white"
                              onClick={() => handleSuggestionClick(suggestion)}
                            >
                              {suggestion}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-start space-x-3"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-white/90 rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={startVoiceInput}
                className={`${isListening ? 'bg-red-100 text-red-600' : 'bg-white/80'}`}
              >
                <Mic className="h-4 w-4" />
              </Button>
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about your health..."
                className="flex-1 bg-white/80"
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              />
              <Button
                onClick={sendMessage}
                disabled={!inputMessage.trim()}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default AIAssistant;