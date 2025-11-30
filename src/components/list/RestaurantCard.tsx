import { View, Image } from 'react-native';
import React from 'react';
import { restaurantStyles } from '@unistyles/restuarantStyles';
import ScalePress from '@components/ui/ScalePress';
import { navigate } from '@utils/NavigationUtils';
import CustomText from '@components/global/CustomText';
import StarRating from '@components/ui/StarRating';
import DottedLine from '@components/ui/DottedLine';

const RestaurantCard = ({ item }: any) => {
  const style = restaurantStyles;
  return (
    <ScalePress
      onPress={() => {
        navigate('RestaurantScreen', {
          item: item,
        });
      }}
    >
      <View style={style.card}>
        <View>
          <Image source={{ uri: item?.imageUrl }} style={style.image} />
        </View>

        <View style={style.info}>
          <View style={style.textContainer}>
            <View style={style.textPart}>
              <CustomText
                variant="h5"
                style={style.name}
                numberOfLines={1}
                fontFamily="Okra-Bold"
              >
                {item.name}
              </CustomText>
              <CustomText>
                {item.time} . {item.distance} , ₹150 for one
              </CustomText>
            </View>
            <StarRating rating={item.rating} />
          </View>
          <DottedLine />
          {item.discount && (
            <CustomText>
              {item.discount}{' '}
              {item.discountAmount && `. ${item.discountAmount}`}
            </CustomText>
          )}
        </View>
      </View>
    </ScalePress>
  );
};

export default RestaurantCard;
