import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image 
        source={require('./assets/agri-logo.png')}
        style={styles.logo}
      />
      <Text style={styles.title}>Welcome to FarmConnect</Text>
      <Text style={styles.subtitle}>Your Agricultural Companion</Text>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.button, styles.signupButton]}
        onPress={() => navigation.navigate('Signup')}
      >
        <Text style={[styles.buttonText, styles.signupButtonText]}>Sign Up</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[styles.button, styles.signupButton]}
        onPress={() => navigation.navigate('AreaMeasurement')}
      >
        <Text style={[styles.buttonText, styles.signupButtonText]}>Map Test</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[styles.button, styles.signupButton]}
        onPress={() => navigation.navigate('LiveTracking')}
      >
        <Text style={[styles.buttonText, styles.signupButtonText]}>Live Tracking</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[styles.button, styles.signupButton]}
        onPress={() => navigation.navigate('HomeDashboard')}
      >
        <Text style={[styles.buttonText, styles.signupButtonText]}>Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f9f5',
    padding: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#5d8c5b',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#2e7d32',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  signupButton: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#2e7d32',
  },
  signupButtonText: {
    color: '#2e7d32',
  },
});

export default HomeScreen;