// app/webview.js
import React, { useState, useRef, useLayoutEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { WebView } from 'react-native-webview';
import { useRouter, useSearchParams, useLocalSearchParams } from 'expo-router';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import tw from 'twrnc';

/**
 * Ensure default header is hidden (expo-router honors this).
 * We also call navigation.setOptions(...) to cover router versions that ignore this export.
 */
export const options = {
  headerShown: false,
};

export default function WebViewScreen() {
  const router = useRouter();
  const navigation = useNavigation();

  // Try both hooks depending on expo-router version
  const paramsHook =
    (typeof useSearchParams === 'function' && useSearchParams) ||
    (typeof useLocalSearchParams === 'function' && useLocalSearchParams);
  const params = paramsHook ? paramsHook() : null;
  let urlParam = params?.url ?? null;

  // Extra: hide any nav header programmatically (covers versions where export doesn't work)
  useLayoutEffect(() => {
    try {
      if (navigation && typeof navigation.setOptions === 'function') {
        navigation.setOptions({ headerShown: false });
      }
    } catch (e) {
      // ignore
    }
  }, [navigation]);

  const [loading, setLoading] = useState(true);
  const webviewRef = useRef(null);

  if (!urlParam) {
    return (
      <View style={tw`flex-1 items-center justify-center bg-white`}>
        <Text style={tw`text-sm text-gray-700`}>No URL provided to load the webview.</Text>
        <TouchableOpacity style={tw`mt-4`} onPress={() => router.push('/dashboard')}>
          <Text style={tw`text-blue-500`}>Go to Dashboard</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // decode and normalize the url
  let decodedUrl = String(urlParam);
  try {
    decodedUrl = decodeURIComponent(decodedUrl);
  } catch (e) {
    // ignore decode errors
  }
  if (!/^https?:\/\//i.test(decodedUrl)) {
    decodedUrl = 'https://' + decodedUrl.replace(/^\/+/, '');
  }

  // 🔹 Function: handle Exit button
  const handleExit = async () => {
    try {
      // Clear cache/storage completely
      await AsyncStorage.clear();
      // Navigate back to login page (replace so it resets navigation stack)
      router.replace('/');
    } catch (error) {
      console.error('Error clearing cache:', error);
      Alert.alert('Error', 'Failed to clear app cache.');
    }
  };

  return (
    <View style={tw`flex-1 bg-white`}>
      {/* Custom header: light blue background, title "Dialer", Exit button on right */}
      <View style={[tw`flex-row items-center justify-between px-4 py-3`, styles.header]}>
        <Text style={[tw`text-lg font-semibold`, styles.title]}>Dialer</Text>
        <TouchableOpacity onPress={handleExit} style={tw`px-3 py-1`}>
          <Text style={[tw`font-semibold`, styles.exit]}>Exit</Text>
        </TouchableOpacity>
      </View>

      <WebView
        ref={webviewRef}
        source={{ uri: decodedUrl }}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.warn('WebView error: ', nativeEvent);
          Alert.alert('Error', 'Failed to load page');
        }}
        style={{ flex: 1 }}
      />

      {loading ? (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#2572cb" />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#E6F9FF', // light-blue header background
    borderBottomColor: '#E6F9FF',
  },
  title: {
    color: '#2572cb', // title color (blue)
  },
  exit: {
    color: '#2572cb', // exit button color (blue)
  },
  loadingOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 56, // below header
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
});
