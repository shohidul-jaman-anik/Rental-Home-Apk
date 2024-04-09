import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeIcon from 'react-native-vector-icons/FontAwesome';
import UsersIcon from 'react-native-vector-icons/FontAwesome5';
import DashboardIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import FavoritesIcon from 'react-native-vector-icons/MaterialIcons';

import HomeScreens from './app/screens/HomeScreens/HomeScreens';
import AboutScreen from './app/screens/AboutScreen/AboutScreen';
import CustomHeader from './app/screens/HomeScreens/CustomHeader';
import RegisterScreen from './app/screens/AuthScreens/RegisterScreen';
import LoginScreens from './app/screens/AuthScreens/LoginScreens';
import AccountScreen from './app/screens/AccountScreen/AccountScreen';
import TenantsDashboard from './app/screens/TenantsDashboard/TenantsDashboard';
import FavoritesScreen from './app/screens/FavoritesScreen/FavoritesScreen';
import StatesList from './app/screens/HomeScreens/StatesList';
import PropertyPage from './app/screens/StatePage/PropertyPage';
import PropertyDetails from './app/screens/StatePage/PropertyDetails/PropertyDetails';

// Create navigator
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Main Screen */}
        <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />

        {/* Others Screen Route */}
        <Stack.Screen name="Login" component={LoginScreens}
          options={{
            // headerTransparent: true,
            headerTitle: "",
          }}
        />
        <Stack.Screen name="Register" component={RegisterScreen}
          options={{
            headerTitle: "",
          }}
        />
        <Stack.Screen name="PropertyPage" component={PropertyPage}
          options={{
            headerTitle: "",
          }}
        />
        <Stack.Screen name="PropertyDetails" component={PropertyDetails}
          options={{
            headerTitle: "",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


const MainTabs = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const toggleModal = () => {
    setIsModalVisible(!isModalVisible);
  };

  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator initialRouteName="Home">
        <Tab.Screen
          name="Home"
          component={HomeScreens}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: () => (
              <HomeIcon name="home" size={25} color="gray" />
            ),
            headerTitle: () => <CustomHeader title="Home" />,
          }}
        />
        <Tab.Screen
          name="Favorites"
          component={FavoritesScreen}
          options={{
            tabBarLabel: 'Favorites',
            tabBarIcon: () => (
              <FavoritesIcon name="favorite" size={25} color="gray" />
            ),
            headerTitle: () => <CustomHeader title="Favorites" />,
          }}
        />
        <Tab.Screen
          name="Dashboard"
          component={TenantsDashboard}
          options={{
            tabBarLabel: 'Dashboard',
            tabBarIcon: () => (
              <DashboardIcon name="view-dashboard" size={25} color="gray" />
            ),
            headerTitle: () => <CustomHeader title="Dashboard" />,
          }}
        />
        <Tab.Screen
          name="Account"
          component={AccountScreen}
          options={{
            tabBarLabel: 'Account',
            tabBarIcon: () => (
              <UsersIcon name="user-alt" size={20} color="gray" />
            ),
            headerTitle: () => <CustomHeader title="Account" />,
          }}
        // listeners={({ navigation, route }) => ({
        //   tabPress: (e) => {
        //     e.preventDefault();
        //     toggleModal();
        //   },
        // })}
        />
      </Tab.Navigator>

      {/* Modal for Account Screen */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={toggleModal}
      >
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
          <TouchableOpacity onPress={toggleModal}>
            <Text style={{ color: 'white', fontSize: 20 }}>This is a modal. Click to close.</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};