// SplashScreen.js
import React, { useEffect } from 'react';
import { View, ActivityIndicator, Image, Text } from 'react-native';
import { supabase } from '../Lib/supabaseClient';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (session) {
        navigation.replace('Home');
      } else {
        navigation.replace('Login');
      }
    };

    const interval = setTimeout(()=>{

        checkSession();
    },1500)
    return () => clearTimeout(interval);
  }, [navigation]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center',backgroundColor:"black" }}>
      <Image
      source={require('../assets/ori_logo.png')}
      style={{height:200,width:200 , borderRadius:200,color:'white'}}
      />
      <Text style={{color:'white' , fontSize:50,fontWeight:'700',marginTop:20}}>MRU</Text>
      <Text style={{color:'white' , fontSize:50,fontWeight:'700'}}>EventHive</Text>
    </View>
  );
}
