import { View, Image } from 'react-native';
import React from 'react';
import { emptyStyles } from '@unistyles/emptyStyles';

const DiningScreen = () => {
  const styles = emptyStyles;

  return (
    <View style={styles.container(false)}>
      <Image
        source={require('@assets/images/coming_soon3.png')}
        style={styles.emptyImage}
      />
      {/* <Text>DiningScreen</Text> */}
    </View>
  );
};

export default DiningScreen;
