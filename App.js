import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';

// Icon Import:
import HomeIcon from 'react-native-vector-icons/FontAwesome';
import MessageIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import BookmarkIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import LocationIcon from 'react-native-vector-icons/Entypo';

// Page Import:
import HomeScreens from './app/screens/HomeScreens/HomeScreens';
import CustomHeader from './app/screens/HomeScreens/CustomHeader';
import RegisterScreen from './app/screens/AuthScreens/RegisterScreen';
import LoginScreens from './app/screens/AuthScreens/LoginScreens';
import TenantsDashboard from './app/screens/TenantsDashboard/ProfileHomePage/TenantsDashboard';
import PropertyPage from './app/screens/StatePage/PropertyPage';
import PropertyDetails from './app/screens/StatePage/PropertyDetails/PropertyDetails';
import AllReviewsScreen from './app/screens/StatePage/PropertyDetails/AllReviewsScreen';
import userImg from './assets/images/user.png';
import ChangePasswordScreen from './app/screens/TenantsDashboard/ProfileSubPage/GeneralSubProfile/ChangePasswordScreen';
import MessagesScreen from './app/screens/MessagesScreen/MessagesScreen';
import LocationScreens from './app/screens/LocationScreens/LocationScreens';
import PrivacyPolicyScreen from './app/screens/TenantsDashboard/ProfileSubPage/GeneralSubProfile/PrivacyPolicyScreen';

// Create navigator
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Main Screen */}
        <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="Drawer" component={MainDrawer} options={{ headerShown: false }} />

        {/* Others Screen Route */}
        {/* <Stack.Screen name="Login" component={LoginScreens}
          options={{
            headerTitle: "",
          }}
        /> */}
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
            headerTransparent: true,
            headerTitle: "",
            headerTintColor: 'gray'
          }}
        />
        <Stack.Screen name="AllReviewsScreen" component={AllReviewsScreen}
          options={{
            headerTitle: "",
          }}
        />
        <Stack.Screen name="ChangePassword" component={ChangePasswordScreen}
          options={{
            headerTitle: "",
          }}
        />
        <Stack.Screen name="PrivacyPolicyScreen" component={PrivacyPolicyScreen}
          options={{
            headerTitle: "",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const MainDrawer = () => {
  return (
    <Drawer.Navigator initialRouteName="Login">
      <Drawer.Screen
        name="Login"
        component={LoginScreens}
      />
    </Drawer.Navigator>
  );
};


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
            headerShown: false,
            tabBarIcon: () => (
              <HomeIcon name="home" size={25} color="gray" />
            ),
          }}
        />
        <Tab.Screen
          name="Message"
          component={MessagesScreen}
          options={{
            tabBarLabel: 'Message',
            tabBarIcon: () => (
              <MessageIcon name="message-text" size={25} color="gray" />
            ),
            headerTitle: () => <CustomHeader title="Message" />,
          }}
        />
        <Tab.Screen
          name="Location"
          component={LocationScreens}
          options={{
            tabBarLabel: 'Location',
            tabBarIcon: () => (
              <LocationIcon name="location" size={25} color="gray" />
            ),
            headerTitle: () => <CustomHeader title="Location" />,
          }}
        />

        <Tab.Screen
          name="Bookmark"
          component={MainDrawer}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <BookmarkIcon name="bookmark-minus" size={25} color="gray" />
            ),
          }}
        // listeners={({ navigation, route }) => ({
        //   tabPress: (e) => {
        //     e.preventDefault();
        //     toggleModal();
        //   },
        // })}
        />
        <Tab.Screen
          name="Dashboard"
          component={TenantsDashboard}
          options={{
            tabBarLabel: 'Dashboard',
            tabBarIcon: () => (
              <Image source={userImg}
                style={{ width:27, height: 27, resizeMode: 'contain' }} />
            ),
            headerTitle: () => <CustomHeader title="Dashboard" />,
          }}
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