
import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';

import {
  NavigationContainer,
  DefaultTheme as NavigationDefaultTheme,
} from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import {
  PaperProvider,
  MD3LightTheme,
} from 'react-native-paper';

import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './src/firebase/firebaseConfig';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import ExploreEventsScreen from './src/screens/ExploreEventsScreen';
import EventDetailsScreen from './src/screens/EventDetailsScreen';
import MyEventsScreen from './src/screens/MyEventsScreen';
import WeatherScreen from './src/screens/WeatherScreen';

const Stack = createNativeStackNavigator();

const purpleTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#7554D6',
    onPrimary: '#FFFFFF',
    primaryContainer: '#EAE3FF',
    onPrimaryContainer: '#28105E',
    secondary: '#9275FF',
    background: '#F7F5FF',
    surface: '#FFFFFF',
    surfaceVariant: '#EAE3FF',
    outline: '#C9BCEB',
  },
};

const navigationTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    primary: '#7554D6',
    background: '#F7F5FF',
    card: '#FFFFFF',
    text: '#251B3D',
    border: '#E5DDF7',
  },
};

export default function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setCheckingAuth(false);
    });

    return unsubscribe;
  }, []);

  if (checkingAuth) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#F7F5FF',
        }}
      >
        <ActivityIndicator size="large" color="#7554D6" />
      </View>
    );
  }

  return (
    <PaperProvider theme={purpleTheme}>
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: 'fade',
          }}
        >
          {user ? (
            <>
              <Stack.Screen name="Home" component={HomeScreen} />
              <Stack.Screen name="ExploreEvents" component={ExploreEventsScreen} />
              <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
              <Stack.Screen name="MyEvents" component={MyEventsScreen} />
              <Stack.Screen name="Weather" component={WeatherScreen} />
            </>
          ) : (
            <>
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Register" component={RegisterScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
