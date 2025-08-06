import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../Screens/HomeScreen';
import FilterScreen from '../Screens/FilterScreen';
import ProfileScreen from '../Screens/ProfileScreen';
import SplashScreen from '../Screens/SplashScreen';
import Liked from '../Screens/Liked';
import Createevent from '../Screens/CreateEvent';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CreateTabHandler from '../Screens/CreateTabHandler';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator screenOptions={() => ({
          tabBarShowLabel: false,
        })}>
      
      <Tab.Screen name="Home" component={HomeScreen} 
       options={{
            tabBarStyle: { backgroundColor: '#101010' },
            tabBarLabelStyle: { color: 'blue' },
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? (
                <MaterialCommunityIcons name="home" size={35} color="#fff" />
              ) : (
                <MaterialCommunityIcons
                  name="home"
                  size={35}
                  color="#adb5bd"
                />
              ),
          }}
      />
      <Tab.Screen name="liked" component={Liked} 
       options={{
            tabBarStyle: { backgroundColor: '#101010' },
            tabBarLabelStyle: { color: '#008E97' },
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? (
                <Entypo name="heart" size={30} color="#fff" />
              ) : (
                <Entypo name="heart" size={30} color="#adb5bd" />
              ),
          }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} 
       options={{
            tabBarStyle: { backgroundColor: '#101010' },
            tabBarLabelStyle: { color: '#008E97' },
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? (
                <Ionicons
                  name="person-circle"
                  size={30}
                  color="#fff"
                />
              ) : (
                <Ionicons
                  name="person-circle-outline"
                  size={30}
                  color="#adb5bd"
                />
              ),
          }}
      />
            <Tab.Screen name="create" component={CreateTabHandler} 
            options={{
            tabBarStyle: { backgroundColor: '#101010' },
            tabBarLabelStyle: { color: '#008E97' },
            headerShown: false,
            tabBarIcon: ({ focused }) =>
              focused ? (
                <Ionicons
                  name="create"
                  size={30}
                  color="#fff"
                />
              ) : (
                <Ionicons
                  name="create-outline"
                  size={30}
                  color="#adb5bd"
                />
              ),
          }}
            />

    </Tab.Navigator>
  );
}
