import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../Lib/supabaseClient';
import LottieView from 'lottie-react-native';

const ProfileScreen = ({ navigation }) => {
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await AsyncStorage.getItem('@user_info');
      if (user) {
        setUserInfo(JSON.parse(user));
      }
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    await AsyncStorage.clear();
    // navigation.replace('Login'); // adjust your login screen route
  };

  if (!userInfo) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={{flexDirection:'row',alignItems:'center'}}>

      <Text style={styles.title}>Profile</Text>
       <LottieView 
                    source={require('../assets/profile.json')} 
                    autoPlay 
                    loop 
                    style={styles.lottie} 
                  />
      </View>
      

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{userInfo.name}</Text>

        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>{userInfo.phone}</Text>

        <Text style={styles.label}>Roll Number</Text>
        <Text style={styles.value}>{userInfo.roll}</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{userInfo.email}</Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    justifyContent: 'space-between',
  },
     lottie: {
    width: 50,
    height: 50,
    
    alignSelf:'center'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'start',
    color: '#222',
   
  },
  card: {
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    padding: 20,
    marginTop: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginTop: 10,
  },
  value: {
    fontSize: 18,
    fontWeight: '500',
    color: '#222',
  },
  logoutButton: {
    backgroundColor: '#ff4d4d',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 20,
    marginTop: 30,
    alignItems: 'center',
    shadowColor: '#ff4d4d',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 5,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#999',
  },
});


export default ProfileScreen;
