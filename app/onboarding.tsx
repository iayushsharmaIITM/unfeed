import React, { useState, useRef } from 'react';
import { View, FlatList, Pressable, Text, ViewToken } from 'react-native';
import { useRouter } from 'expo-router';
import { Brain, Moon, Sparkles, Check } from 'lucide-react-native';
import OnboardingSlide from '@/components/OnboardingSlide';

const slides = [
  {
    id: '1',
    title: 'Welcome to Unfeed',
    description: 'Reclaim your focus and dopamine levels. Break free from digital addiction.',
    Icon: Sparkles,
    color: '#4F46E5', // Indigo
  },
  {
    id: '2',
    title: 'Track Your Progress',
    description: 'Visualize your journey to a balanced mind with intuitive charts and insights.',
    Icon: Brain,
    color: '#EC4899', // Pink
  },
  {
    id: '3',
    title: 'Sleep Better',
    description: 'Improve your sleep quality by reducing screen time before bed.',
    Icon: Moon,
    color: '#8B5CF6', // Violet
  },
];

export default function Onboarding() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);

  const viewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0 && viewableItems[0].index !== null) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleNext = async () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      router.replace('/survey');
    }
  };

  return (
    <View className="flex-1 bg-white">
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={({ item }) => <OnboardingSlide {...item} />}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={viewConfig}
        scrollEventThrottle={32}
      />

      <View className="h-1/5 justify-between items-center px-8 pb-12">
        {/* Paginator */}
        <View className="flex-row space-x-2">
          {slides.map((_, i) => (
            <View
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentIndex ? 'w-8 bg-indigo-600' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </View>

        {/* Next Button */}
        <Pressable
          onPress={handleNext}
          className="w-full bg-indigo-600 py-4 rounded-2xl items-center flex-row justify-center active:bg-indigo-700"
        >
          <Text className="text-white font-bold text-lg mr-2">
            {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
          {currentIndex === slides.length - 1 && (
             <Check size={20} color="white" />
          )}
        </Pressable>
      </View>
    </View>
  );
}
