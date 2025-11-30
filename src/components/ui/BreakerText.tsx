import { View } from 'react-native';
import React from 'react';
import { loginStyles } from '@unistyles/authStyles';
import CustomText from '@components/global/CustomText';

const BreakerText = ({ text }: { text: string }) => {
  const styles = loginStyles;

  return (
    <View style={styles.breakerContainer}>
      <View style={styles.horizontalLine} />
      <CustomText
        fontSize={12}
        fontFamily="Okra-Medium"
        style={styles.breakerText}
      >
        {text}
      </CustomText>
    </View>
  );
};

export default BreakerText;
