// LoginBeforeCreate.js

import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import useAuthStore from '../store/authStore';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
export default function LoginBeforeCreate() {

  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const login = useAuthStore((state) => state.login);

  const { isLoggedIn } = useAuthStore();


const navigation = useNavigation();


  const handleLogin = () => {
     

    const success = login(id, password);
    if (success) {
      navigation.replace('CreateEvent');
    } else {
      Alert.alert('Login Failed', 'Invalid ID or Password');
    }
  };

 useFocusEffect(
  useCallback(() => {
    if (isLoggedIn) {
      navigation.replace('CreateEvent');
    }
    // Optional cleanup when screen is unfocused
    return () => {
      console.log('Screen is unfocused');
    };
  }, [isLoggedIn, navigation]) // dependencies here
);

  return (
    <View style={styles.container}>

        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#333" />
      </TouchableOpacity>
      <Text style={styles.title}>Login to Create Event</Text>

      <TextInput
        placeholder="Enter User ID"
        value={id}
        onChangeText={setId}
        style={styles.input}
        placeholderTextColor="#aaa"
      />

      <TextInput
        placeholder="Enter Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
        placeholderTextColor="#aaa"
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f8',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
   backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#1e1e1e',
  },
  input: {
    width: '100%',
    padding: 15,
    borderRadius: 10,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#333',
  },
  button: {
    width: '100%',
    backgroundColor: '#3D5AFE',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
});
