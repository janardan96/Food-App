import { View, Image } from 'react-native';
import React from 'react';
import { emptyStyles } from '@unistyles/emptyStyles';

const LiveScreen = () => {
  const styles = emptyStyles;

  return (
    <View style={styles.container(true)}>
      <Image
        source={require('@assets/images/coming_soon2.jpg')}
        style={styles.emptyImage}
      />
      {/* <Text>LiveScreen</Text> */}
    </View>
  );
};

export default LiveScreen;
