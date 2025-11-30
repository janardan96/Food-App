import { View } from 'react-native';
import React from 'react';
import { homeStyles } from '@unistyles/homeStyles';
import LottieView from 'lottie-react-native';

const Graphics = () => {
  const styles = homeStyles;

  return (
    <View style={styles.lottieContainer} pointerEvents="none">
      <LottieView
        enableMergePathsAndroidForKitKatAndAbove
        enableSafeModeAndroid
        style={styles.lottie}
        source={require('@assets/animations/event.json')}
        autoPlay
        loop
        // loop={Platform.OS !== 'android'}
        hardwareAccelerationAndroid
      />
    </View>
  );
};

export default Graphics;
