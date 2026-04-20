import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

import HomeScreen from '../screens/HomeScreen';
import ProductDetailsScreen from '../screens/ProductDetailScreen';
import CartScreen from '../screens/CartScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import FavouriteScreen from '../screens/FavouriteScreen';
import ProfileScreen from '../screens/ProfileScreen';
import PaymentScreen from '../screens/PaymentScreen';
import OrderSuccessScreen from '../screens/OrderSuccessScreen';
import MyOrdersScreen from '../screens/MyOrdersScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import NotificationsScreen from '../screens/NotificationsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function CustomTabBar({ state, descriptors, navigation }) {
  const { t } = useTranslation();
  return (
    <View className="absolute bottom-6 self-center w-[92%] bg-white/70 rounded-full flex-row justify-evenly items-center py-2.5 shadow-lg border border-white/50 backdrop-blur-md">
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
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

        let iconName;
        if (route.name === 'Home') iconName = 'home';
        else if (route.name === 'Cart') iconName = 'cart';
        else if (route.name === 'Favs') iconName = 'heart';
        else if (route.name === 'Profile') iconName = 'person';

        if (isFocused) {
          return (
            <TouchableOpacity key={route.name} onPress={onPress} onLongPress={onLongPress} className="bg-primary flex-row items-center px-5 py-3 rounded-full shadow-sm">
              <Ionicons name={iconName} size={20} color="white" />
              <Text className="text-white font-medium ml-2 font-fellix">{t(route.name.toLowerCase())}</Text>
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity key={route.name} onPress={onPress} onLongPress={onLongPress} className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm">
            <Ionicons name={iconName} size={22} color="#9CA3AF" />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function MainTabNavigator() {
  return (
    <Tab.Navigator 
        tabBar={(props) => <CustomTabBar {...props} />} 
        screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Favs" component={FavouriteScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabNavigator} />
            <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Payment" component={PaymentScreen} />
            <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
            <Stack.Screen name="MyOrders" component={MyOrdersScreen} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}