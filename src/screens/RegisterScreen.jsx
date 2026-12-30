import React, { useState } from 'react';
import {View,Text,TextInput,StyleSheet,ImageBackground,TouchableOpacity,ScrollView,KeyboardAvoidingView,Platform,StatusBar,} from 'react-native';

import THEME from '../constants';
import CustomButton from '../components/CustomButton';
import { authInstance } from '../config/firebase';
import {createUserWithEmailAndPassword,updateProfile,} from '@react-native-firebase/auth';

function RegisterScreen({ navigation }) {

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    if (!fullName.trim()) {
      return 'Please enter your full name';
    }

    if (!email.trim()) {
      return 'Please enter your email';
    }

    if (!email.includes('@')) {
      return 'Please enter a valid email';
    }

    if (password.length < 6) {
      return 'Password must be at least 6 characters';
    }

    return null;
  };

  const handleRegister = async () => {

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    setLoading(true);

    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          authInstance,
          email.trim(),
          password
        );

      await updateProfile(userCredential.user, {
        displayName: fullName.trim(),
      });

      console.log('Account created successfully!');
      console.log('User UID:', userCredential.user.uid);

      setFullName('');
      setEmail('');
      setPassword('');

    } catch (error) {

      if (error.code === 'auth/email-already-in-use') {
        setError('This email is already registered.');
      } else if (error.code === 'auth/invalid-email') {
        setError('Invalid email address.');
      } else if (error.code === 'auth/weak-password') {
        setError('Password is too weak.');
      } else {
        setError('Registration failed. Please try again.');
        console.log(error);
      }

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
            {/* Header */}
            <View style={styles.header}>

              <Text style={styles.brandName}>
                Coffee Shop
              </Text>

              <Text style={styles.tagline}>
                Good Coffee • Good Mood
              </Text>

              <Text style={styles.title}>
                Create Account
              </Text>

              <Text style={styles.subtitle}>
                Join us and enjoy your coffee
              </Text>

            </View>

            {/* Registration Form */}
            <View style={styles.form}>

              <TextInput
                style={styles.input}
                placeholder="Full Name"
                placeholderTextColor="#795B4A"
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />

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

              {/* Register Button */}
              <CustomButton
                title={loading ? 'Creating Account...' : 'Create Account'}
                onPress={handleRegister}
                disabled={loading}
              />

              {/* Login Option */}
              <View style={styles.loginContainer}>

                <Text style={styles.loginText}>
                  Already have an account?
                </Text>

                <TouchableOpacity
                  onPress={() => navigation.navigate('Login')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.loginLink}>
                    Login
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
    marginBottom: THEME.spacing.xl,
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
    marginBottom: THEME.spacing.xl,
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
    backgroundColor: 'rgba(255,255,255,0.94)',
    padding: THEME.spacing.lg,
    paddingTop: 35,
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

  loginContainer: {
    alignItems: 'center',
    marginTop: THEME.spacing.xl,
    gap: THEME.spacing.sm,
  },

  loginText: {
    color: THEME.colors.text,
    fontSize: THEME.typography.fontSize.regular,
  },

  loginLink: {
    color: THEME.colors.primary,
    fontSize: THEME.typography.fontSize.medium,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});
export default RegisterScreen;