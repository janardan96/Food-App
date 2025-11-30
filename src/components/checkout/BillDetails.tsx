import { View, StyleSheet } from 'react-native';
import React from 'react';
import { Colors } from '@unistyles/Constants';
import Icon from '@components/global/Icon';
import { RFValue } from 'react-native-responsive-fontsize';
import CustomText from '@components/global/CustomText';

const ReportItem = ({
  underline = false,
  iconName,
  price,
  title,
}: {
  underline?: boolean;
  iconName: string;
  title: string;
  price: number;
}) => {
  return (
    <View style={[style.flexRowBetween, { marginBottom: 10 }]}>
      <View style={style.flexRow}>
        <Icon
          iconFamily="MaterialIcons"
          name={iconName}
          size={RFValue(12)}
          color={Colors.lightText}
        />
        <CustomText
          style={{
            textDecorationLine: underline ? 'underline' : 'none',
            textDecorationStyle: 'dashed',
          }}
          variant="h6"
        >
          {title}
        </CustomText>
      </View>
      <CustomText variant="h6"> ₹ {price}</CustomText>
    </View>
  );
};

const BillDetails = ({ totalItemPrice }: { totalItemPrice: number }) => {
  return (
    <View style={style.container}>
      <CustomText style={style.text} fontFamily="Okra-Bold">
        Bill Details
      </CustomText>
      <View style={style.billContainer}>
        <ReportItem
          iconName="article"
          title="Items total"
          price={totalItemPrice}
        />
        <ReportItem iconName="pedal-bike" title="Delivery Charge" price={29} />
        <ReportItem iconName="shopping-bag" title="Handling Charge" price={2} />
        <ReportItem iconName="cloudy-snowing" title="Surge Charge" price={3} />
      </View>

      <View style={[{ marginBottom: 15 }, style.flexRowBetween]}>
        <CustomText variant="h7" style={style.text} fontFamily="Okra-Bold">
          Grand total
        </CustomText>
        <CustomText style={style.text} fontFamily="Okra-Bold">
          ₹ {totalItemPrice + 34}
        </CustomText>
      </View>
    </View>
  );
};

export default BillDetails;

const style = StyleSheet.create({
  container: {
    marginVertical: 15,
    backgroundColor: '#fff',
    borderRadius: 15,
  },
  text: {
    marginHorizontal: 10,
    marginTop: 15,
  },
  billContainer: {
    padding: 10,
    paddingBottom: 0,
    borderBottomColor: Colors.border,
    borderBottomWidth: 0.7,
  },
  flexRowBetween: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  flexRow: {
    gap: 5,
    alignItems: 'center',
    flexDirection: 'row',
  },
});
