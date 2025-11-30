/* eslint-disable react-hooks/exhaustive-deps */
import { View, ScrollView, SafeAreaView } from 'react-native';
import React, { useEffect } from 'react';
import { useAppSelector } from '@states/reduxHook';
import { selectRestaurantCartItem } from '@states/reducers/cartSlice';
import { modelStyles } from '@unistyles/modelStyles';
import CustomText from '@components/global/CustomText';
import MiniFoodCart from '@components/restaurant/MiniFoodCart';

const RemoveItemModal = ({
  item,
  closeModal,
  restaurant,
}: {
  item: any;
  restaurant: any;
  closeModal: () => void;
}) => {
  const cartItem = useAppSelector(
    selectRestaurantCartItem(restaurant?.id, item?.id),
  );

  const styles = modelStyles;

  useEffect(() => {
    if (!cartItem) {
      closeModal();
    }
  }, [cartItem]);

  return (
    <View>
      <View style={styles.noShadowHeaderContainer}>
        <View style={styles.flexRowGap}>
          <CustomText fontFamily="Okra-Bold" fontSize={13}>
            Customizations for {item?.name}
          </CustomText>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainerWhiteBackground}>
        {cartItem?.customizations?.map(cus => {
          return (
            <MiniFoodCart
              item={item}
              cus={cus}
              key={cus.id}
              restaurant={restaurant}
            />
          );
        })}
      </ScrollView>
      <SafeAreaView />
    </View>
  );
};

export default RemoveItemModal;
