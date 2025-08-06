
import React from 'react';
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainTabs from './MainTabs';
import LoginBeforeCreate from '../Screens/LoginBeforeCreate';
import CreateEvent from '../Screens/CreateEvent';
import EventDetailsScreen from '../Screens/EventDetailsScreen';

const Stack = createNativeStackNavigator();

export default function MainTabsStack() {
  return (
    <Stack.Navigator  screenOptions={{ headerShown: false }}>
       
      <Stack.Screen name="main" component={MainTabs} />
     <Stack.Screen name="CreateEvent" component={CreateEvent} />
     <Stack.Screen name="LoginBeforeCreate" component={LoginBeforeCreate} />
     <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
    </Stack.Navigator>
  );
}
 