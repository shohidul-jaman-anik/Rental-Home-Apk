import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreens from './src/screens/HomeScreens/HomeScreens';
import AboutScreen from './src/screens/AboutScreen/AboutScreen';
import { StyleSheet, Text, View } from 'react-native';
import { globalStyles } from './src/styles/GlobalStyle';

// Create a stack navigator
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: "orange"
          },
          headerTintColor: "white",
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20
          },
          headerTitleAlign: 'center',
          headerBackTitleVisible: false,
          headerBackTitleStyle: {
            fontWeight: 'normal'
          },
          headerShown: true
        }}>
        <Stack.Screen name="Home" component={HomeScreens} />
        <Stack.Screen name="About" component={AboutScreen} options={{title:"Our Company"}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
