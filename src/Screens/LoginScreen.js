import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { TextInput, IconButton } from 'react-native-paper';
import { supabase } from '../Lib/supabaseClient';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);
const[loading , setloading] = useState(false)

const handleLogin = async () => {
  setloading(true)
  if (!email || !password) {
    Alert.alert('Missing Fields', 'Please enter both email and password.');
    return;
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
     setloading(false)
    Alert.alert('Login Failed', error.message);

  } else {
    setloading(false)
    Alert.alert('Success', 'Logged in successfully!');
    // Navigate to main/home screen
    // navigation.replace('Main'); // adjust your stack screen name
  }
};

 return (
  <View style={{ flex: 1 }}>
    {loading ? (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    ) : (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.avatarRow}>
            <Image source={require('../assets/logo.jpeg')} style={styles.avatar} />
          </View>

          <Text style={styles.title}>
            Welcome back{'\n'}to <Text style={styles.brand}>EVENTHIVE</Text>
          </Text>

          <TextInput
            label="Email"
            mode="outlined"
            textColor="black"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            left={<TextInput.Icon icon="email-outline" />}
            theme={{
              roundness: 15,
              colors: {
                primary: '#facc15',
              },
            }}
          />

          <TextInput
            label="Password"
            mode="outlined"
            textColor="black"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={secureText}
            style={styles.input}
            left={<TextInput.Icon icon="lock-outline" />}
            right={
              <TextInput.Icon
                icon={secureText ? 'eye-off-outline' : 'eye-outline'}
                onPress={() => setSecureText(!secureText)}
              />
            }
            theme={{
              roundness: 15,
              colors: {
                primary: '#facc15',
              },
            }}
          />

          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginText}>LOGIN</Text>
          </TouchableOpacity>

          <Text style={styles.bottomText}>
            Don’t have an account?{' '}
            <Text
              style={styles.loginLink}
              onPress={() => navigation.replace('Signup')}
            >
              Signup
            </Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    )}
  </View>
);

};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 25,
    justifyContent: 'center',
  },
  avatarRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 25,
    gap: 10,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginHorizontal: 5,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  brand: {
    color: '#fbbf24',
  },
  input: {
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  forgot: {
    color: '#555',
    fontSize: 13,
  },
  loginBtn: {
    backgroundColor: '#000',
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomText: {
    textAlign: 'center',
    marginTop: 25,
    color: '#222',
  },
  loginLink: {
    color: 'blue',
    fontWeight: 'bold',
  },
});
