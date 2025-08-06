import React, { useCallback, useEffect } from 'react';
import { View, ActivityIndicator, Button, Text, TouchableOpacity, StyleSheet } from 'react-native';
import useAuthStore from '../store/authStore';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import LottieView from 'lottie-react-native';

export default function CreateTabHandler() {
  const navigation = useNavigation();
  const { isLoggedIn } = useAuthStore();

  useEffect(() => {
    if (isLoggedIn) {
      navigation.navigate('CreateEvent');
    } else {
      navigation.navigate('LoginBeforeCreate');
    }
  });

 

 
  return (
     <View style={styles.container}>
      <LottieView 
        source={require('../assets/login.json')} 
        autoPlay 
        loop 
        style={styles.lottie} 
      />

      <Text style={styles.text}>Login to Create Event</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('LoginBeforeCreate')}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  lottie: {
    width: 250,
    height: 250,
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 20,
    textAlign: 'center',
    color: '#000',
  },
  button: {
    backgroundColor: '#000',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
