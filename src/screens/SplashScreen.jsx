import React from 'react';
import {View,Text,ImageBackground,StyleSheet,StatusBar,} from 'react-native';

import THEME from '../constants';

function SplashScreen() {
  return (
    <ImageBackground
      source={require('../assets/SplashScreen.png')}
      style={styles.container}
      resizeMode="cover"
    >
      <StatusBar
        hidden={true}
      />

      <View style={styles.overlay}>
        <Text style={styles.title}>
          Coffee Shop
        </Text>

        <Text style={styles.tagline}>
          Fall in Love with Coffee in Blissful Delight
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingBottom: 65,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: THEME.colors.white,
    marginBottom: 12,
  },

  tagline: {
    fontSize: 16,
    color: THEME.colors.white,
    textAlign: 'center',
    lineHeight: 24,
  },
});
export default SplashScreen;