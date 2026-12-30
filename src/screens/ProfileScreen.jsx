import React, { useContext } from 'react';
import {View,Text,StyleSheet,} from 'react-native';

import { UserRound, Coffee } from 'lucide-react-native';

import THEME from '../constants';
import CustomButton from '../components/CustomButton';
import { AuthContext } from '../context/AuthContext';
import { signOut } from '@react-native-firebase/auth';
import { authInstance } from '../config/firebase';

function ProfileScreen({ navigation }) {

  const { user, loading } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await signOut(authInstance);
      console.log('Logout successful!');
    } catch (error) {
      console.log('Logout error:', error);
    }
  };

  return (
    <View style={styles.container}>

      {loading ? (
        <Text style={styles.message}>
          Checking account...
        </Text>
      ) : user ? (
        <View style={styles.profileContent}>

          <Text style={styles.heading}>
            My Profile
          </Text>

          {/* Default Profile Avatar */}
          <View style={styles.avatarContainer}>
            <UserRound
              size={65}
              color={THEME.colors.white}
              strokeWidth={1.5}
            />
          </View>

          {/* User Information */}
          <Text style={styles.title}>
            {user.displayName || 'User'}
          </Text>

          <Text style={styles.subtitle}>
            {user.email}
          </Text>

          {/* Coffee Shop Label */}
          <View style={styles.memberBadge}>
            <Coffee
              size={16}
              color={THEME.colors.primary}
            />
            <Text style={styles.memberText}>
              Coffee Shop Member
            </Text>
          </View>

          {/* Profile Buttons */}
          <View style={styles.buttonGroup}>

            <CustomButton
              title="My Orders"
              onPress={() => navigation.navigate('OrderHistory')}
            />

            <View style={styles.spacing} />

            <CustomButton
              title="Logout"
              onPress={handleLogout}
            />

          </View>

        </View>
      ) : (
        <View style={styles.profileContent}>

          <Text style={styles.heading}>
            My Profile
          </Text>

          <View style={styles.avatarContainer}>
            <UserRound
              size={65}
              color={THEME.colors.white}
              strokeWidth={1.5}
            />
          </View>

          <Text style={styles.title}>
            Welcome!
          </Text>

          <Text style={styles.subtitle}>
            Login to access your account
          </Text>

          <View style={styles.buttonGroup}>

            <CustomButton
              title="Create Account"
              onPress={() => navigation.navigate('Register')}
            />

            <View style={styles.spacing} />

            <CustomButton
              title="Login"
              onPress={() => navigation.navigate('Login')}
            />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: THEME.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    padding: THEME.spacing.xl,
  },

  profileContent: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: THEME.colors.background,
    paddingVertical: THEME.spacing.xxl,
    paddingHorizontal: THEME.spacing.lg,
    borderRadius: 24,
    elevation: 4,
  },

  heading: {
    fontSize: THEME.typography.fontSize.heading,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.xxl,
  },

  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: THEME.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: THEME.spacing.lg,
    borderWidth: 5,
    borderColor: THEME.colors.secondary,
  },

  title: {
    fontSize: THEME.typography.fontSize.heading,
    fontWeight: THEME.typography.fontWeight.bold,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.sm,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: THEME.typography.fontSize.regular,
    color: THEME.colors.secondaryText,
    marginBottom: THEME.spacing.lg,
    textAlign: 'center',
  },

  memberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.surface,
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.sm,
    borderRadius: 20,
    marginBottom: THEME.spacing.xxl,
    gap: THEME.spacing.sm,
  },

  memberText: {
    color: THEME.colors.primary,
    fontSize: THEME.typography.fontSize.small,
    fontWeight: THEME.typography.fontWeight.semibold,
  },

  buttonGroup: {
    width: '100%',
    maxWidth: 320,
  },

  spacing: {
    height: THEME.spacing.md,
  },

  message: {
    fontSize: THEME.typography.fontSize.medium,
    color: THEME.colors.secondaryText,
  },

});

export default ProfileScreen;
