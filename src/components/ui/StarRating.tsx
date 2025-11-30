import { View, StyleSheet } from 'react-native';
import React from 'react';
import CustomText from '@components/global/CustomText';
import Icon from '@components/global/Icon';

const getRatingColor = (rating: number) => {
  if (rating >= 4) {
    return '#1C653C';
  } else if (rating >= 3) {
    return '#128415';
  } else if (rating >= 2) {
    return '#e67e22';
  } else if (rating >= 1) {
    return '#953925';
  } else {
    return '#ccc';
  }
};

const StarRating = ({ rating }: { rating: number }) => {
  const backgroundColor = getRatingColor(rating);
  return (
    <View style={[styles.container, { backgroundColor }]}>
      <CustomText color="#fff" fontSize={12} fontFamily="Okra-Bold">
        {rating || '-'}
      </CustomText>
      <Icon name="star" iconFamily="MaterialIcons" color="#fff" size={16} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    borderRadius: 10,
    gap: 5,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default StarRating;
