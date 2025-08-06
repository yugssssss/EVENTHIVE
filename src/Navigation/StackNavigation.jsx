import { NavigationContainer } from '@react-navigation/native';
import AuthStack from './AuthStack';
import MainTabs from './MainTabs';
import React, { useEffect, useState } from 'react';
import SplashScreen from '../Screens/SplashScreen';
import { supabase } from '../Lib/supabaseClient';
import MainTabsStack from './MainTabsStack';

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true); // true initially

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setLoading(false); // hide splash after checking
    };

    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (loading) return <SplashScreen />;



  
  return (
    <NavigationContainer>
      {session ? <MainTabsStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
