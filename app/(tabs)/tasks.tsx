import React, { useState } from 'react';
import { View, Text, FlatList, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Trash2, CheckCircle, Circle } from 'lucide-react-native';
import Animated, { Layout, FadeInDown, FadeOutLeft } from 'react-native-reanimated';

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Morning Meditation', completed: false },
    { id: '2', title: 'Read for 30 mins', completed: true },
    { id: '3', title: 'No phone 1 hour before bed', completed: false },
  ]);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([{ id: Date.now().toString(), title: newTask, completed: false }, ...tasks]);
      setNewTask('');
    }
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50 px-6 pt-4">
      <Text className="text-3xl font-bold text-gray-900 mb-6">Today&apos;s Tasks</Text>

      {/* Add Task Input */}
      <View className="flex-row items-center mb-6">
        <TextInput
          className="flex-1 bg-white p-4 rounded-xl text-lg shadow-sm mr-3 border border-gray-100"
          placeholder="Add a new task..."
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={addTask}
        />
        <Pressable
            onPress={addTask}
            className="bg-indigo-600 p-4 rounded-xl shadow-md active:bg-indigo-700"
        >
            <Plus color="white" size={24} />
        </Pressable>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item, index }) => (
          <Animated.View
            entering={FadeInDown.delay(index * 100)}
            exiting={FadeOutLeft}
            layout={Layout.springify()}
            className="mb-3"
          >
             <View className={`flex-row items-center bg-white p-4 rounded-xl shadow-sm border ${item.completed ? 'border-gray-100' : 'border-indigo-100'}`}>
                <Pressable onPress={() => toggleTask(item.id)} className="mr-3">
                   {item.completed ? (
                       <CheckCircle color="#10B981" size={24} />
                   ) : (
                       <Circle color="#6366F1" size={24} />
                   )}
                </Pressable>
                <Text className={`flex-1 text-lg ${item.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                    {item.title}
                </Text>
                <Pressable onPress={() => deleteTask(item.id)} className="p-2">
                    <Trash2 color="#EF4444" size={20} />
                </Pressable>
             </View>
          </Animated.View>
        )}
      />
    </SafeAreaView>
  );
}
