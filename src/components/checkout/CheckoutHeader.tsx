import { View, StyleSheet, SafeAreaView, Pressable } from 'react-native';
import React from 'react';
import { Colors } from '@unistyles/Constants';
import { goBack } from '@utils/NavigationUtils';
import Icon from '@components/global/Icon';
import CustomText from '@components/global/CustomText';
import { RFValue } from 'react-native-responsive-fontsize';

const CheckoutHeader = ({ title }: { title: string }) => {
  return (
    <SafeAreaView>
      <View style={style.flexRow}>
        <View style={style.flexRowGap}>
          <Pressable onPress={() => goBack()}>
            <Icon name="chevron-back" iconFamily="Ionicons" size={16} />
          </Pressable>

          <View>
            <CustomText fontFamily="Okra-Bold" fontSize={11} style={style.text}>
              {title}
            </CustomText>

            <CustomText
              fontFamily="Okra-Medium"
              fontSize={10}
              style={style.text2}
            >
              Delivery to Kirari
            </CustomText>
          </View>
        </View>

        <View style={{ width: 20 }}>
          <Icon
            iconFamily="Ionicons"
            name="share-outline"
            color={Colors.primary}
            size={RFValue(16)}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CheckoutHeader;

const style = StyleSheet.create({
  flexRow: {
    justifyContent: 'space-between',
    padding: 10,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomWidth: 0.6,
    borderColor: Colors.border,
  },
  flexRowGap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  text: {
    textAlign: 'left',
  },
  text2: {
    textAlign: 'left',
    opacity: 0.5,
  },
});
