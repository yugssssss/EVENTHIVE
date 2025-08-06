import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput } from 'react-native-paper';
import { supabase } from '../Lib/supabaseClient';

const SignupScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [roll, setRoll] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
    const [check, setcheck] = useState(false)
  const handleSignup = async () => {
    if (!name || !roll || !phone || !email || !password) {
      Alert.alert('All fields are required!');
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      Alert.alert('Signup Error', error.message);
    } 
  const userid = data.user.id;
    const { data: userInsert, error: insertError } = await supabase
    .from('users')
    .insert([
      {
        
        name: name,
        roll: roll,
        email: email,
        phone: phone,
      },
    ]);

  if (insertError) {
    Alert.alert('Database Error', insertError.message);
  } else {
    
    Alert.alert('Success', 'Check your email to verify your account');

    navigation.replace('Login');
  } 

  };

  return (
    <KeyboardAvoidingView style={{flex:1}}  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={styles.avatarRow}>
              <Image source={require('../assets/logo.jpeg')} style={styles.avatar} />
              
            </View>
      
            <Text style={styles.title2}>Welcome {'\n'}to <Text style={styles.brand}>EVENTHIVE</Text></Text>
      <Text style={styles.title}>Create your Account</Text>

      <TextInput
        label="Name"
        value={name}
        onChangeText={setName}
        mode="outlined"
        style={styles.input}
         textColor='black'
         theme={{
          roundness:15,
    colors: {
      primary: '#facc15', // 🟡 Yellow (tailwind yellow-400)
    }
  }}
      />
      <TextInput
        label="Roll Number"
        value={roll}
        onChangeText={setRoll}
        mode="outlined"
        style={styles.input}
         textColor='black'
         theme={{
          roundness:15,
    colors: {
      primary: '#facc15', // 🟡 Yellow (tailwind yellow-400)
    }
  }}
      />
      <View style={{marginBottom:15}}>
        
      <TextInput
        label="Phone Number"
        value={phone}
        onChangeText={(text) => {
    if (/^\d*$/.test(text) && text.length <= 10) {
      setPhone(text);
     
    }
  }}
        mode="outlined"
        keyboardType="phone-pad"
        style={{backgroundColor:'white'}}
         textColor='black'
         theme={{
          roundness:15,
    colors: {
      primary: '#facc15', // 🟡 Yellow (tailwind yellow-400)
    }
  }}
      />
      {phone.length > 0 && phone.length !== 10 && (
        <Text style={{ color: 'red', marginTop: 5 }}>
          Must be exactly 10 digits
        </Text>
      )}
      </View>
      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        mode="outlined"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
         textColor='black'
         theme={{
          roundness:15,
    colors: {
      primary: '#facc15', // 🟡 Yellow (tailwind yellow-400)
    }
  }}
      />
      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        mode="outlined"
        secureTextEntry
        style={styles.input}
         textColor='black'
         theme={{
          roundness:15,
    colors: {
      primary: '#facc15', // 🟡 Yellow (tailwind yellow-400)
    }
  }}
      />
      

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>SIGNUP</Text>
      </TouchableOpacity>

      <Text style={styles.bottomText}>
        Already have an account?{' '}
        <Text
          style={styles.loginLink}
          onPress={() => navigation.replace('Login')}
        >
          Login
        </Text>
      </Text>
    </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    color: '#111',
  },
  input: {
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#000',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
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
  title2: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  brand: {
    color: '#fbbf24',
  },
});
