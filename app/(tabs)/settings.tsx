import React from 'react';
import { View, Text, Switch, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { LogOut, Bell, Moon, Shield } from 'lucide-react-native';

export default function SettingsScreen() {
  const router = useRouter();

  const handleReset = async () => {
    await AsyncStorage.clear();
    router.replace('/onboarding');
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50 px-6 pt-4">
      <Text className="text-3xl font-bold text-gray-900 mb-8">Settings</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="bg-white rounded-2xl p-4 shadow-sm mb-6">
           <Text className="text-gray-400 font-bold uppercase text-xs mb-4 ml-2">Preferences</Text>

           <View className="flex-row items-center justify-between py-3 px-2 border-b border-gray-100">
             <View className="flex-row items-center">
               <View className="bg-indigo-100 p-2 rounded-lg mr-3">
                 <Bell size={20} color="#4F46E5" />
               </View>
               <Text className="text-lg text-gray-800">Notifications</Text>
             </View>
             <Switch value={true} trackColor={{ true: '#4F46E5' }} />
           </View>

           <View className="flex-row items-center justify-between py-3 px-2">
             <View className="flex-row items-center">
               <View className="bg-purple-100 p-2 rounded-lg mr-3">
                 <Moon size={20} color="#9333EA" />
               </View>
               <Text className="text-lg text-gray-800">Dark Mode</Text>
             </View>
             <Switch value={false} trackColor={{ true: '#9333EA' }} />
           </View>
        </View>

        <View className="bg-white rounded-2xl p-4 shadow-sm mb-6">
           <Text className="text-gray-400 font-bold uppercase text-xs mb-4 ml-2">Account</Text>

           <View className="flex-row items-center justify-between py-3 px-2 border-b border-gray-100">
             <View className="flex-row items-center">
               <View className="bg-green-100 p-2 rounded-lg mr-3">
                 <Shield size={20} color="#10B981" />
               </View>
               <Text className="text-lg text-gray-800">Privacy Policy</Text>
             </View>
           </View>

           <Pressable onPress={handleReset} className="flex-row items-center justify-between py-3 px-2">
             <View className="flex-row items-center">
               <View className="bg-red-100 p-2 rounded-lg mr-3">
                 <LogOut size={20} color="#EF4444" />
               </View>
               <Text className="text-lg text-red-500">Reset App Data</Text>
             </View>
           </Pressable>
        </View>

        <View className="items-center mt-4">
          <Text className="text-gray-400">Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
