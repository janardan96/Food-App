import { Colors } from '@unistyles/Constants';
import React, { ReactNode } from 'react';
import { SafeAreaView, StyleSheet, View, ViewStyle } from 'react-native';

interface CustomSafeAreaProps {
  children: ReactNode;
  style?: ViewStyle;
}

function CustomSafeAreaView(props: CustomSafeAreaProps) {
  const { children, style } = props;
  return (
    <View style={[styles.container, style]}>
      <SafeAreaView />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});

export default CustomSafeAreaView;
