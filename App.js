import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreens from './src/screens/HomeScreens/HomeScreens';
import AboutScreen from './src/screens/AboutScreen/AboutScreen';
import { StyleSheet, Text, View, Image } from 'react-native';
import { globalStyles } from './src/styles/GlobalStyle';

// Create a stack navigator
const Stack = createNativeStackNavigator();

const Logo = (props) => {
  const { title, img } = props;
  return (
    <View style={globalStyles.stackHeaderContainer}>
      <Image style={globalStyles.stackTitleImg} source={img} />
      <Text style={globalStyles.stackTitleText}>{title}</Text>
    </View>
  )
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: "orange"
          },
          headerTitleAlign: 'center',
        }}>
        <Stack.Screen name="Home" component={HomeScreens} options={{ headerTitle: () => <Logo title="Home" img={require('./assets/favicon.png')} />, }} />
        <Stack.Screen name="About" component={AboutScreen} options={{ headerTitle: () => <Logo title="About" img={require('./assets/favicon.png')} />, }} />
      </Stack.Navigator>
    </NavigationContainer >
  );
}
