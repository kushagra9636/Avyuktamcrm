// app/index.js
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
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import tw from 'twrnc';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const API_URL = 'https://dialerphilippines.com/avyuktacrm.com/DialerAPI/loginapi.php';

export default function LoginScreen() {
  const router = useRouter();

  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  // card size adjustment
  const baseMaxWidth = Math.min(width - 48, 360);
  const cardWidth = baseMaxWidth + 20;
  const cardMinHeight = 560 + 20;

  const handleLoginPress = async () => {
    if (!userId.trim() || !password) {
      Alert.alert('Validation', 'Please enter user id and password');
      return;
    }

    setLoading(true);
    try {
      // payload per your requirement
      const payload = {
        phone_number: password, // password -> phone_number
        app_id: userId,         // userId -> app_id
      };

      const resp = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      // parse JSON
      const json = await resp.json();

      // expect shape: { status:200, message:"...", server_ip:"https://..." }
      if (!json || typeof json !== 'object') {
        console.warn('Unexpected API response:', json);
        Alert.alert('Login failed', 'Invalid response from server.');
        setLoading(false);
        return;
      }

      if (json.status !== 200) {
        const msg = json.message || 'Login failed';
        Alert.alert('Login failed', msg.toString());
        setLoading(false);
        return;
      }

      let url = json.server_ip || json.server || json.url || null;

      if (!url) {
        Alert.alert('Login failed', 'No server URL returned from API.');
        setLoading(false);
        return;
      }

      // json.server_ip may contain escaped slashes (parsing fixed it), ensure protocol
      url = String(url).replace(/\\+/g, ''); // remove stray backslashes
      if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url.replace(/^\/+/, '');
      }

      // navigate to webview page, passing url as a query param
      router.push(`/webview?url=${encodeURIComponent(url)}`);
    } catch (err) {
      console.error('Login error', err);
      Alert.alert('Error', 'Failed to login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[tw`flex-1`, { backgroundColor: '#E8F6FF' }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* decorative top texture */}
      <View style={[tw`absolute w-full`, { height: 320, backgroundColor: '#DFF6FF', top: 0 }]} />
      <View
        style={[
          tw`absolute rounded-full`,
          {
            width: width * 1.2,
            height: width * 0.8,
            backgroundColor: '#E6F9FF',
            left: -width * 0.1,
            top: -width * 0.35,
            opacity: 0.9,
          },
        ]}
      />

      <ScrollView contentContainerStyle={tw`flex-1 justify-center items-center px-6 py-10`} keyboardShouldPersistTaps="handled">
        {/* Logo OUTSIDE the card */}
        <View style={tw`w-full items-center mb-4`}>
          <Image
            source={{ uri: 'https://urm.avyuktacrm.com//logo_new.png' }}
            style={{ width: 280, height: 120 }}
            resizeMode="contain"
          />
        </View>

        {/* Card */}
        <View style={[tw`items-center`, { width: cardWidth }]}>
          <View
            style={[
              { backgroundColor: '#ffffff', width: cardWidth, minHeight: cardMinHeight },
              tw`rounded-3xl shadow-lg overflow-hidden`,
              { elevation: 6, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 20 },
            ]}
          >
            <View style={tw`px-6 py-6`}>
              <Text style={tw`text-3xl font-bold text-gray-800 mb-2`}>Welcome Back!</Text>
              <Text style={tw`text-sm text-gray-500 mb-6`}>Sign in now and continue to your MCRM dashboard.</Text>

              {/* User ID */}
              <Text style={tw`text-sm text-gray-700 mb-2`}>App ID</Text>
              <TextInput
                value={userId}
                onChangeText={setUserId}
                placeholder="Enter your user id"
                placeholderTextColor="#9CA3AF"
                autoCapitalize="none"
                keyboardType="default"
                style={[tw`w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-4 text-gray-900`, { fontSize: 16 }]}
              />

              {/* Password */}
              <Text style={tw`text-sm text-gray-700 mb-2`}>Password</Text>
              <View style={[tw`w-full flex-row items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-0 mb-4`, { paddingVertical: 0 }]}>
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

              {/* Remember */}
              <View style={tw`flex-row items-center mb-6`}>
                <TouchableOpacity onPress={() => setRemember(!remember)} style={tw`flex-row items-center`} activeOpacity={0.8}>
                  <View style={[tw`w-5 h-5 border rounded-sm items-center justify-center mr-3`, { borderColor: '#9CA3AF' }]}>
                    {remember ? <Text style={{ color: '#2572cb' }}>✓</Text> : null}
                  </View>
                  <Text style={tw`text-sm text-gray-700`}>Remember me</Text>
                </TouchableOpacity>
              </View>

              {/* Sign in button */}
              <TouchableOpacity
                onPress={handleLoginPress}
                style={[tw`w-full rounded-full py-3 items-center mb-5`, { backgroundColor: '#2572cb' }]}
                activeOpacity={0.85}
                disabled={loading}
              >
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={tw`text-white text-lg font-semibold`}>Sign in</Text>}
              </TouchableOpacity>

              <View style={tw`mt-2`}>
                <Text style={tw`text-sm text-gray-500 text-center`}></Text>
              </View>
            </View>
          </View>

          {/* Footer: Sign up */}
          <View style={tw`mt-6 items-center`}>
            <Text style={tw`text-sm text-gray-600`}>
              Don’t have an account?{' '}
              <Text style={tw`text-blue-500`} onPress={() => Alert.alert('Sign up', 'Please contact support to create an account.')}>
                Sign up
              </Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
