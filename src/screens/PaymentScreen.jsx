import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useDispatch } from 'react-redux';
import { placeOrder } from '../modules/shop/ProductSlice';
import * as Notifications from 'expo-notifications';
import { useCartStore } from '../store/useCartStore';

export default function PaymentScreen({ navigation, route }) {
  const { t } = useTranslation();
  const { total } = route.params;
  const dispatch = useDispatch();
  const cartItems = useCartStore(state => state.cart);
  const clearCart = useCartStore(state => state.clearCart);
  const [address, setAddress] = useState('');
  const [method, setMethod] = useState('UPI');

  const methods = [
    { id: 'UPI', icon: 'qrcode' },
    { id: 'Card', icon: 'credit-card-outline' },
    { id: 'Net Banking', icon: 'bank-outline' },
    { id: 'COD', icon: 'cash-marker' },
  ];

  const handlePay = async () => {
    if (!address) return alert(t('enter_full_address'));
    dispatch(placeOrder({ total, address, paymentMethod: method, items: cartItems }));
    clearCart();
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title: t('order_success') || 'Order Success!',
        body: t('order_success_desc') || `Your payment of ₹${total} was successful. Order is being processed.`,
        sound: true,
      },
      trigger: null,
    });
    
    navigation.navigate('OrderSuccess');
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA] px-5">
      <View className="flex-row items-center py-4">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="chevron-left" size={24} />
        </TouchableOpacity>
        <Text className="text-xl font-bold ml-4 font-fellix">{t('checkout')}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text className="text-gray-400 font-bold mb-3 mt-4 font-fellix">{t('delivery_address')}</Text>
        <TextInput 
          multiline 
          numberOfLines={3}
          placeholder={t('enter_full_address')}
          className="bg-white p-4 rounded-2xl border border-gray-100 mb-8 font-fellix"
          placeholderTextColor="#9CA3AF"
          onChangeText={setAddress}
          value={address}
        />

        <Text className="text-gray-400 font-bold mb-3 font-fellix">{t('payment_method')}</Text>
        {methods.map((m) => (
          <TouchableOpacity 
            key={m.id} onPress={() => setMethod(m.id)}
            className={`flex-row items-center p-4 rounded-2xl mb-3 border ${method === m.id ? 'border-primary bg-blue-50' : 'border-gray-100 bg-white'}`}
          >
            <MaterialCommunityIcons name={m.icon} size={24} color={method === m.id ? '#1C1B1F' : 'gray'} />
            <Text className={`flex-1 ml-4 font-semibold font-fellix ${method === m.id ? 'text-primary' : 'text-gray-500'}`}>{t(m.id.toLowerCase().replace(' ', '_'))}</Text>
            <View className={`w-5 h-5 rounded-full border-2 items-center justify-center ${method === m.id ? 'border-primary' : 'border-gray-300'}`}>
              {method === m.id && <View className="w-2.5 h-2.5 bg-primary rounded-full" />}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity onPress={handlePay} className="bg-primary py-4 rounded-full mb-6 shadow-lg">
        <Text className="text-white text-center font-bold text-lg font-fellix">{t('pay')} ₹{(total || 0).toLocaleString()}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}