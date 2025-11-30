import { View } from 'react-native';
import React from 'react';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSharedState } from './SharedContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { useUnistyles } from 'react-native-unistyles';
import { tabStyles } from '@unistyles/tabStyles';
import Animated, {
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { Colors, screenWidth } from '@unistyles/Constants';
import ScalePress from '@components/ui/ScalePress';
import {
  DeliveryTabIcon,
  DiningTabIcon,
  LiveTabIcon,
  ReorderTabIcon,
} from './TabIcon';

const CustomTabBar = (props: BottomTabBarProps) => {
  const { state, navigation } = props;
  console.log({ props });
  const { scrollY } = useSharedState();

  const bottom = useSafeAreaInsets();

  //   const {  } = useUnistyles();
  const styles = tabStyles;

  const isLiveTabFocused = state.routes[state?.index]?.name === 'Live';

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY:
            scrollY.value === 1
              ? withTiming(100, { duration: 300 })
              : withTiming(0, { duration: 300 }),
        },
      ],
    };
  });

  const indicatorStyle = useAnimatedStyle(() => {
    const baseLeft = 10;
    let slideValue = state.index == 3 ? 0.23 : 0.24;
    return {
      left: withTiming(baseLeft + state.index * screenWidth * slideValue),
    };
  });

  return (
    <>
      <Animated.View
        style={[
          styles.tabBarContainer,
          animatedStyle,
          {
            paddingBottom: bottom.bottom,
            backgroundColor: isLiveTabFocused ? Colors.dark : Colors.background,
          },
        ]}
      >
        <View style={styles.tabBarContainer}>
          {state.routes.map((route, index) => {
            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route?.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            return (
              <ScalePress
                onLongPress={onLongPress}
                onPress={onPress}
                key={index}
                style={[styles.tabItem, isFocused ? styles.focusedTabItem : {}]}
              >
                {route?.name === 'Delivery' && (
                  <DeliveryTabIcon focused={isFocused} />
                )}

                {route?.name === 'Reorder' && (
                  <ReorderTabIcon focused={isFocused} />
                )}

                {route?.name === 'Dining' && (
                  <DiningTabIcon focused={isFocused} />
                )}

                {route?.name === 'Live' && <LiveTabIcon focused={isFocused} />}
              </ScalePress>
            );
          })}
        </View>
      </Animated.View>
    </>
  );
};

export default CustomTabBar;
