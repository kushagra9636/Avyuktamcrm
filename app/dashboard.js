// app/dashboard.js
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import tw from 'twrnc';
import { useRouter } from 'expo-router';

export default function Dashboard() {
  const router = useRouter();
  return (
    <View style={tw`flex-1 items-center justify-center bg-white`}>
      <Text style={tw`text-2xl font-bold mb-4`}>Dashboard</Text>
      <Text style={tw`text-sm text-gray-600 mb-6`}>This is a placeholder dashboard.</Text>

      <TouchableOpacity style={tw`px-4 py-2 bg-blue-500 rounded`} onPress={() => router.push('/')}>
        <Text style={tw`text-white`}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}
