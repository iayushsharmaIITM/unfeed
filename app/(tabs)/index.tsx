import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Zap, Clock, TrendingUp } from 'lucide-react-native';

export default function HomeScreen() {
  const [userName] = useState('Friend');
  const [goals, setGoals] = useState<string[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    // In a real app, user name might come from profile
    const storedGoals = await AsyncStorage.getItem('userGoals');
    if (storedGoals) {
      setGoals(JSON.parse(storedGoals));
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-6 pt-4" showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(600)}>
          <Text className="text-gray-500 text-lg">Good Morning,</Text>
          <Text className="text-3xl font-bold text-gray-900 mb-6">{userName}</Text>
        </Animated.View>

        {/* Dopamine Level Card */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(600)}
          className="bg-indigo-600 rounded-3xl p-6 mb-6 shadow-lg shadow-indigo-200"
        >
          <View className="flex-row justify-between items-start mb-4">
            <View>
              <Text className="text-indigo-100 font-medium mb-1">Dopamine Level</Text>
              <Text className="text-4xl font-bold text-white">Balanced</Text>
            </View>
            <View className="bg-white/20 p-2 rounded-full">
              <Zap color="white" size={24} fill="white" />
            </View>
          </View>
          <View className="h-2 bg-indigo-900/30 rounded-full mb-2 overflow-hidden">
            <View className="h-full bg-green-400 w-3/4 rounded-full" />
          </View>
          <Text className="text-indigo-100 text-xs">Keep up the good work! Your focus is improving.</Text>
        </Animated.View>

        <Text className="text-xl font-bold text-gray-900 mb-4">Daily Insights</Text>

        <View className="flex-row justify-between mb-6">
            <Animated.View entering={FadeInDown.delay(300).duration(600)} className="bg-white p-4 rounded-2xl flex-1 mr-2 shadow-sm">
                <View className="bg-orange-100 w-10 h-10 rounded-full items-center justify-center mb-2">
                    <Clock color="#EA580C" size={20} />
                </View>
                <Text className="text-gray-500 text-xs font-medium">Screen Time</Text>
                <Text className="text-xl font-bold text-gray-900">2h 15m</Text>
                <Text className="text-green-600 text-xs">↓ 12% vs yesterday</Text>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(400).duration(600)} className="bg-white p-4 rounded-2xl flex-1 ml-2 shadow-sm">
                 <View className="bg-blue-100 w-10 h-10 rounded-full items-center justify-center mb-2">
                    <TrendingUp color="#2563EB" size={20} />
                </View>
                <Text className="text-gray-500 text-xs font-medium">Focus Score</Text>
                <Text className="text-xl font-bold text-gray-900">85/100</Text>
                <Text className="text-green-600 text-xs">↑ 5% vs yesterday</Text>
            </Animated.View>
        </View>

        <Text className="text-xl font-bold text-gray-900 mb-4">Your Goals</Text>
        <View className="pb-10">
          {goals.length > 0 ? (
            goals.map((goal, index) => (
              <Animated.View
                key={goal}
                entering={FadeInDown.delay(500 + index * 100).duration(600)}
                className="bg-white p-4 rounded-xl mb-3 shadow-sm border border-gray-100 flex-row items-center"
              >
                 <View className="w-2 h-2 rounded-full bg-indigo-500 mr-3" />
                 <Text className="text-gray-700 font-medium capitalize">{goal.replace('-', ' ')}</Text>
              </Animated.View>
            ))
          ) : (
            <Text className="text-gray-400 italic">No goals set yet.</Text>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
