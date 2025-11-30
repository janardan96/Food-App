import LoginScreen from '@features/auth/LoginScreen';
import SplashScreen from '@features/auth/SplashScreen';
import CheckoutScreen from '@features/checkout/CheckoutScreen';
import OrderSuccessScreen from '@features/checkout/OrderSuccessScreen';
import RestaurantsScreen from '@features/restaurants/RestaurantsScreen';
import UserBottomTabs from '@features/tabs/UserBottomTabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { navigationRef } from '@utils/NavigationUtils';

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="RestaurantScreen" component={RestaurantsScreen} />

      <Stack.Screen
        options={{ animation: 'fade' }}
        name="LoginScreen"
        component={LoginScreen}
      />
      <Stack.Screen
        options={{ animation: 'fade' }}
        name="UserBottomTab"
        component={UserBottomTabs}
      />
      <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />
      <Stack.Screen name="OrderSuccessScreen" component={OrderSuccessScreen} />
    </Stack.Navigator>
  );
}

export default function Navigation() {
  return (
    <NavigationContainer ref={navigationRef}>
      <RootStack />
    </NavigationContainer>
  );
}
