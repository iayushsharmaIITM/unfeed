import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, Layout } from 'react-native-reanimated';
import { Check, ArrowRight } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OPTIONS = [
  { id: 'focus', label: 'Improve Focus', icon: '🎯' },
  { id: 'sleep', label: 'Better Sleep', icon: '😴' },
  { id: 'anxiety', label: 'Reduce Anxiety', icon: '🧘' },
  { id: 'addiction', label: 'Phone Addiction', icon: '📱' },
  { id: 'productivity', label: 'Boost Productivity', icon: '🚀' },
];

export default function Survey() {
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  const toggleOption = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleComplete = async () => {
    // Save preferences
    await AsyncStorage.setItem('userGoals', JSON.stringify(selected));
    await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
    router.replace('/(tabs)');
  };

  return (
    <View className="flex-1 bg-white pt-16 px-6">
      <Animated.View entering={FadeInDown.duration(600)} className="mb-8">
        <Text className="text-3xl font-bold text-gray-900 mb-2">What brings you here?</Text>
        <Text className="text-lg text-gray-500">Select all that apply to personalize your experience.</Text>
      </Animated.View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="space-y-4 pb-24">
          {OPTIONS.map((option, index) => {
            const isSelected = selected.includes(option.id);
            return (
              <Animated.View
                key={option.id}
                entering={FadeInDown.delay(index * 100).springify()}
                layout={Layout.springify()}
              >
                <Pressable
                  onPress={() => toggleOption(option.id)}
                  className={`flex-row items-center p-4 rounded-xl border-2 transition-all ${
                    isSelected ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white'
                  }`}
                >
                  <Text className="text-2xl mr-4">{option.icon}</Text>
                  <Text className={`text-lg font-medium flex-1 ${isSelected ? 'text-indigo-900' : 'text-gray-700'}`}>
                    {option.label}
                  </Text>
                  <View className={`w-6 h-6 rounded-full border-2 justify-center items-center ${
                      isSelected ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300'
                  }`}>
                    {isSelected && <Check size={14} color="white" />}
                  </View>
                </Pressable>
              </Animated.View>
            );
          })}
        </View>
      </ScrollView>

      <Animated.View
        className="absolute bottom-8 left-6 right-6"
        entering={FadeInDown.delay(800)}
      >
        <Pressable
          onPress={handleComplete}
          disabled={selected.length === 0}
          className={`w-full py-4 rounded-2xl items-center flex-row justify-center ${
             selected.length > 0 ? 'bg-indigo-600 active:bg-indigo-700' : 'bg-gray-300'
          }`}
        >
          <Text className="text-white font-bold text-lg mr-2">Continue</Text>
          <ArrowRight size={20} color="white" />
        </Pressable>
      </Animated.View>
    </View>
  );
}
