import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Image,
  TextInput,
  TouchableOpacity,
  Text,
  View,
  Alert,
  ScrollView,
} from 'react-native';
import tw from 'twrnc';

export default function HomeScreen() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const handleLogin = () => {
    // replace this with real auth logic / navigation
    Alert.alert('Sign in', `User ID: ${userId}\nPassword: ${password}\nRemember: ${remember}`);
  };

  return (
    <KeyboardAvoidingView
      style={tw`flex-1 bg-gray-50`}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={tw`flex-1 justify-center items-center px-6 py-10`}
        keyboardShouldPersistTaps="handled"
      >
        {/* Big Card */}
        <View style={tw`w-full max-w-md bg-white rounded-3xl shadow-lg overflow-hidden`}>
          {/* Top gradient-ish area (approx) with logo inside */}
          <View style={tw`bg-teal-100 items-center justify-center p-8`}>
            <Image
              source={{ uri: 'https://www.avyukta.in/assets/images/logoo.png' }}
              style={tw`w-56 h-28`} /* increased logo size */
              resizeMode="contain"
            />
          </View>

          {/* Card content */}
          <View style={tw`px-6 py-6`}>
            <Text style={tw`text-3xl font-bold text-gray-800 mb-2`}>Welcome Back!</Text>
            <Text style={tw`text-sm text-gray-500 mb-6`}>
              Sign in now and keep earning exciting rewards for your growing little one.
            </Text>

            {/* Email / User ID */}
            <Text style={tw`text-sm text-gray-700 mb-2`}>Email address*</Text>
            <TextInput
              value={userId}
              onChangeText={setUserId}
              placeholder="you@example.com"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="none"
              keyboardType="email-address"
              style={tw`w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-4 text-gray-900`}
            />

            {/* Password */}
            <Text style={tw`text-sm text-gray-700 mb-2`}>Password*</Text>
            <View style={tw`w-full flex-row items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-0 mb-2`}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry={!showPwd}
                style={tw`flex-1 py-3 text-gray-900`}
              />
              <TouchableOpacity onPress={() => setShowPwd(!showPwd)} style={tw`px-2 py-2`}>
                <Text style={tw`text-gray-500`}>{showPwd ? 'Hide' : 'Show'}</Text>
              </TouchableOpacity>
            </View>

            {/* Remember + Forgot */}
            <View style={tw`flex-row justify-between items-center mb-6`}>
              <TouchableOpacity
                onPress={() => setRemember(!remember)}
                style={tw`flex-row items-center`}
                activeOpacity={0.8}
              >
                <View style={tw`w-5 h-5 border border-gray-400 rounded-sm items-center justify-center mr-3`}>
                  {remember ? <Text style={tw`text-teal-600`}>✓</Text> : null}
                </View>
                <Text style={tw`text-sm text-gray-700`}>Remember me</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => Alert.alert('Forgot Password', 'Reset flow not implemented')}>
                <Text style={tw`text-sm text-teal-600`}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>

            {/* Sign in button */}
            <TouchableOpacity
              onPress={handleLogin}
              style={tw`w-full bg-teal-500 rounded-full py-3 items-center mb-5`}
              activeOpacity={0.85}
            >
              <Text style={tw`text-white text-lg font-semibold`}>Sign in</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={tw`flex-row items-center my-3`}>
              <View style={tw`flex-1 h-px bg-gray-200`} />
              <Text style={tw`px-3 text-sm text-gray-400`}>or Continue with</Text>
              <View style={tw`flex-1 h-px bg-gray-200`} />
            </View>

            {/* Social Buttons */}
            <View style={tw`flex-row justify-between gap-3`}>
              <TouchableOpacity
                onPress={() => Alert.alert('Google', 'Google Sign-in not implemented')}
                style={tw`flex-1 flex-row items-center justify-center border border-gray-200 rounded-xl py-3 mr-2`}
              >
                <Text style={tw`mr-2 text-base`}>G</Text>
                <Text style={tw`text-sm text-gray-700`}>Google</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => Alert.alert('Apple', 'Apple Sign-in not implemented')}
                style={tw`flex-1 flex-row items-center justify-center border border-gray-200 rounded-xl py-3 ml-2`}
              >
                <Text style={tw`mr-2 text-base`}></Text>
                <Text style={tw`text-sm text-gray-700`}>Apple</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Footer: Sign up */}
        <View style={tw`mt-6 items-center`}>
          <Text style={tw`text-sm text-gray-600`}>
            Don’t have an account?{' '}
            <Text style={tw`text-teal-600`} onPress={() => Alert.alert('Sign up', 'Sign up flow not implemented')}>
              Sign up
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
