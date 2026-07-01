import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import signInScreen from './screens/signInScreen';
import startScreen from './screens/startScreen';
import signUpScreen from './screens/signUpScreen';
import textVerificationScreen from './screens/textVerificationScreen';


const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false,}}>
        <Stack.Screen name="startScreen" component={startScreen} />
        <Stack.Screen name="signInScreen" component={signInScreen} />
        <Stack.Screen name="signUpScreen" component={signUpScreen} />
        <Stack.Screen name="textVerificationScreen" component={textVerificationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
