/* eslint-disable react-hooks/exhaustive-deps */
import { View, TouchableOpacity, ScrollView } from 'react-native';
import React, { useEffect } from 'react';
import { useAppSelector } from '@states/reduxHook';
import { selectRestaurantCartItem } from '@states/reducers/cartSlice';
import { modelStyles } from '@unistyles/modelStyles';
import CustomText from '@components/global/CustomText';
import { Colors } from '@unistyles/Constants';
import MiniFoodCart from '@components/restaurant/MiniFoodCart';

interface Props {
  item: any;
  restaurant: any;
  onOpenAddModal: () => void;
  closeModal: () => void;
}

const RepeatItemModal = (props: Props) => {
  const { item, closeModal, onOpenAddModal, restaurant } = props;
  const cartItem = useAppSelector(
    selectRestaurantCartItem(restaurant?.id, item?.id),
  );

  console.log({ cartItem });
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
            Repeat last used customization?
          </CustomText>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainerWhiteBackground}>
        {cartItem?.customizations?.map((cus, index) => {
          return (
            <MiniFoodCart
              item={item}
              cus={cus}
              key={index}
              restaurant={restaurant}
            />
          );
        })}
      </ScrollView>

      <View style={styles.noShadowFooterContainer}>
        <TouchableOpacity onPress={onOpenAddModal}>
          <CustomText
            fontFamily="Okra-Bold"
            fontSize={11}
            color={Colors.active}
          >
            + Add new customization
          </CustomText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RepeatItemModal;
