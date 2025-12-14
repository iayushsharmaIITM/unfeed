import React from 'react';
import { View, Text, useWindowDimensions } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LucideIcon } from 'lucide-react-native';

interface OnboardingSlideProps {
  title: string;
  description: string;
  Icon: LucideIcon;
  color: string;
}

export default function OnboardingSlide({ title, description, Icon, color }: OnboardingSlideProps) {
  const { width } = useWindowDimensions();

  return (
    <View style={{ width }} className="flex-1 items-center justify-center px-8">
      <Animated.View
        entering={FadeInDown.delay(200).duration(1000)}
        className={`w-64 h-64 rounded-full items-center justify-center mb-12`}
        style={{ backgroundColor: color + '20' }} // 20% opacity
      >
        <Icon size={120} color={color} />
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(400).duration(1000)}>
        <Text className="text-3xl font-bold text-center text-gray-800 mb-4">
          {title}
        </Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(600).duration(1000)}>
        <Text className="text-lg text-center text-gray-500 leading-6">
          {description}
        </Text>
      </Animated.View>
    </View>
  );
}
