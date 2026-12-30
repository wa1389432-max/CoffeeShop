import React, { useState } from 'react';
import {View,Text,TextInput,StyleSheet,ImageBackground,TouchableOpacity,ScrollView,KeyboardAvoidingView,Platform,StatusBar,} from 'react-native';

import {signInWithEmailAndPassword,} from '@react-native-firebase/auth';
import { authInstance } from '../config/firebase';
import THEME from '../constants';
import CustomButton from '../components/CustomButton';

function LoginScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    if (!email.trim()) {
      return 'Please enter your email';
    }
    if (!email.includes('@')) {
      return 'Please enter a valid email';
    }
    if (!password) {
      return 'Please enter your password';
    }
    return null;
  };

  const handleLogin = async () => {
    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    setLoading(true);
    try {
  await signInWithEmailAndPassword(
    authInstance,
    email.trim(),
    password
  );

  console.log('Login successful!');
    } catch (error) {
      console.log('Login error:', error);

      setError(
        'Invalid email or password. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require('../assets/Background.png')}
      style={styles.background}
      resizeMode="cover"
    >

      <StatusBar
        backgroundColor="transparent"
        barStyle="light-content"
        translucent
      />

      <View style={styles.overlay}>

        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >

            
            {/* Heading */}
            <View style={styles.header}>

              <Text style={styles.brandName}>
                Coffee Shop
              </Text>

              <Text style={styles.tagline}>
                Good Coffee • Good Mood
              </Text>

              <Text style={styles.title}>
                Welcome Back!
              </Text>

              <Text style={styles.subtitle}>
                Login to your Coffee Shop account
              </Text>

            </View>

            {/* Login Form */}
            <View style={styles.form}>

              <TextInput
                style={styles.input}
                placeholder="Email Address"
                placeholderTextColor="#795B4A"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />

              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#795B4A"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              {/* Error Message */}
              {error ? (
                <Text style={styles.errorText}>
                  {error}
                </Text>
              ) : null}

              {/* Login Button */}
              <CustomButton
                title={loading ? 'Logging In...' : 'Login'}
                onPress={handleLogin}
                disabled={loading}
              />

              {/* Create Account */}
              <View style={styles.signupContainer}>

                <Text style={styles.signupText}>
                  Don't have an account?
                </Text>

                <TouchableOpacity
                  onPress={() => navigation.navigate('Register')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.signupLink}>
                    Create Account
                  </Text>
                </TouchableOpacity>

              </View>

            </View>

          </ScrollView>

        </KeyboardAvoidingView>

      </View>

    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(35, 16, 7, 0.48)',
  },

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: THEME.spacing.xl,
    paddingVertical: THEME.spacing.xl,
  },


  header: {
    alignItems: 'center',
    marginBottom: THEME.spacing.xxl,
  },

  brandName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: THEME.colors.white,
    marginBottom: THEME.spacing.xs,
  },

  tagline: {
    fontSize: THEME.typography.fontSize.small,
    color: THEME.colors.secondary,
    letterSpacing: 2,
    marginBottom: THEME.spacing.xxl,
  },

  title: {
    fontSize: THEME.typography.fontSize.heading,
    fontWeight: 'bold',
    color: THEME.colors.white,
    textAlign: 'center',
    marginBottom: THEME.spacing.sm,
  },

  subtitle: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.white,
    textAlign: 'center',
  },

  form: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    padding: THEME.spacing.lg,
    paddingTop: 45,
    borderRadius: 22,
    
  },

  input: {
    backgroundColor: '#FFF5EB',
    borderWidth: 1,
    borderColor: THEME.colors.secondary,
    borderRadius: 12,
    padding: THEME.spacing.lg,
    marginBottom: THEME.spacing.lg,
    fontSize: THEME.typography.fontSize.medium,
    color: THEME.colors.text,
  },

  errorText: {
    color: THEME.colors.error,
    fontSize: THEME.typography.fontSize.small,
    marginBottom: THEME.spacing.md,
  },

  signupContainer: {
    alignItems: 'center',
    marginTop: THEME.spacing.xl,
    gap: THEME.spacing.sm,
  },

  signupText: {
    color: THEME.colors.text,
    fontSize: THEME.typography.fontSize.regular,
  },

  signupLink: {
    color: THEME.colors.primary,
    fontSize: THEME.typography.fontSize.medium,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },

});
export default LoginScreen;