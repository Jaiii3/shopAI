import React, { useContext, useMemo, useCallback, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContext } from '@react-navigation/native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useCartStore } from '../store/useCartStore';

export default function CartScreen() {
  // 1. useContext: Accessing the navigation context instead of relying on props
  const navigation = useContext(NavigationContext);
  
  const { t } = useTranslation();
  const cartItems = useCartStore(state => state.cart);
  const incrementQuantity = useCartStore(state => state.incrementQuantity);
  const decrementQuantity = useCartStore(state => state.decrementQuantity);
  const removeFromCart = useCartStore(state => state.removeFromCart);
  
  const [promoInput, setPromoInput] = React.useState('');
  const [isPromoApplied, setIsPromoApplied] = React.useState(false);

  // 2. useRef: Creating a mutable reference to the TextInput DOM element
  const promoInputRef = useRef(null);

  // 3. useMemo: Memoizing derived state values such as totals to prevent recalculation unless cartItems or isPromoApplied change
  const { subtotal, discount, shipping, total } = useMemo(() => {
    const getPriceValue = (priceString) => {
      if (!priceString) return 0;
      return parseInt(priceString.replace(/[^0-9]/g, ''), 10);
    };

    const currentSubtotal = cartItems.reduce((acc, item) => {
      return acc + (getPriceValue(item.price) * item.quantity);
    }, 0);

    const discountRate = isPromoApplied ? 0.10 : 0.05; // 10% if promo applied, else 5% default
    const currentDiscount = Math.round(currentSubtotal * discountRate);
    const currentShipping = currentSubtotal > 0 ? 150 : 0;
    const currentTotal = currentSubtotal - currentDiscount + currentShipping;

    return { 
      subtotal: currentSubtotal, 
      discount: currentDiscount, 
      shipping: currentShipping, 
      total: currentTotal 
    };
  }, [cartItems, isPromoApplied]);

  // 4. useCallback: Memoizing the handleApplyPromo function so it is not re-created on each render, stabilizing its reference
  const handleApplyPromo = useCallback(() => {
    if (promoInput.trim().toUpperCase() === 'ANNANUKKU50') {
      setIsPromoApplied(true);
      if (promoInputRef.current) {
        promoInputRef.current.blur(); // Using the ref to dismiss the keyboard once applied
      }
    } else {
      setIsPromoApplied(false);
      alert(t('invalid_promo_alert'));
    }
  }, [promoInput, t]);

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA]" edges={['top', 'left', 'right']}>
      <View className="flex-row justify-between items-center px-5 pt-2 mb-6">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="chevron-left" size={24} color="#1C1B1F" />
        </TouchableOpacity>
        <Text className="text-xl font-semibold text-primary font-fellix">{t('cart')}</Text>
        <TouchableOpacity className="p-2">
          <Feather name="shopping-bag" size={20} color="#1C1B1F" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        {cartItems.length === 0 ? (
          <View className="items-center justify-center py-32">
            <Ionicons name="bag-handle-outline" size={80} color="#E5E7EB" />
            <Text className="text-gray-400 text-lg font-medium font-fellix mt-4 text-center w-full">{t('your_cart_is_empty')}</Text>
          </View>
        ) : (
          cartItems.map((item) => (
            <View key={item.cartItemId} className="flex-row mb-6">
              <View className="bg-secondary rounded-2xl w-28 h-32 relative mr-4 overflow-hidden">
                <TouchableOpacity 
                  onPress={() => removeFromCart(item.cartItemId)}
                  className="absolute top-2 left-2 z-10 bg-white/70 rounded-full p-1"
                >
                  <Feather name="x" size={12} color="gray" />
                </TouchableOpacity>
                <Image source={{ uri: item.image }} className="w-full h-full" resizeMode="cover" />
              </View>
              
              <View className="flex-1 justify-center">
                <Text className="text-base font-bold text-primary mb-1 font-fellix" numberOfLines={1}>{item.title}</Text>
                <View className="flex-row gap-2 mb-2 items-center">
                   <Text className="text-xs text-gray-400">{t('size')}: {item.size}</Text>
                   <View style={{ backgroundColor: item.color, width: 10, height: 10, borderRadius: 5 }} />
                </View>
                
                <View className="flex-row justify-between items-center">
                  <Text className="text-lg font-bold text-primary font-fellix">{item.price}</Text>
                  <View className="flex-row items-center bg-secondary rounded-full px-5 py-3 gap-3">
                    <TouchableOpacity onPress={() => decrementQuantity(item.cartItemId)}>
                      <Feather name="minus" size={18} color="gray" />
                    </TouchableOpacity>
                    <Text className="font-semibold font-fellix">{item.quantity}</Text>
                    <TouchableOpacity onPress={() => incrementQuantity(item.cartItemId)}>
                      <Feather name="plus" size={18} color="gray" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ))
        )}

        {cartItems.length > 0 && (
          <>
            <View className={`flex-row items-center bg-white border ${isPromoApplied ? 'border-green-500' : 'border-gray-100'} rounded-full pl-5 pr-1 py-1 mt-4 shadow-sm mb-8`}>
              <TextInput 
                ref={promoInputRef}
                placeholder={t('enter_discount_code')} 
                className="flex-1 text-base font-fellix" 
                placeholderTextColor="#9CA3AF" 
                value={promoInput}
                onChangeText={setPromoInput}
                autoCapitalize="characters"
                editable={!isPromoApplied}
              />
              <TouchableOpacity 
                onPress={handleApplyPromo}
                disabled={isPromoApplied}
                className={`${isPromoApplied ? 'bg-green-500' : 'bg-primary'} px-6 py-3.5 rounded-full`}
              >
                <Text className="text-white font-medium font-fellix">
                  {isPromoApplied ? t('applied') : t('apply')}
                </Text>
              </TouchableOpacity>
            </View>

            <View className="gap-3 mb-24">
              <View className="flex-row justify-between"><Text className="text-gray-500 font-fellix">{t('sub_total')}</Text><Text className="font-bold text-primary font-fellix">₹{(subtotal || 0).toLocaleString()}</Text></View>
              <View className="flex-row justify-between">
                <Text className="text-gray-500 font-fellix">{t('discount')} ({isPromoApplied ? '10%' : '5%'}):</Text>
                <Text className="font-bold text-primary font-fellix">-₹{(discount || 0).toLocaleString()}</Text>
              </View>
              <View className="flex-row justify-between"><Text className="text-gray-500 font-fellix">{t('shipping')}</Text><Text className="font-bold text-primary font-fellix">₹{(shipping || 0).toLocaleString()}</Text></View>
              <View className="h-[1px] bg-gray-200 my-2" />
              <View className="flex-row justify-between"><Text className="text-lg font-bold text-primary font-fellix">{t('total')}</Text><Text className="text-lg font-bold text-primary font-fellix">₹{(total || 0).toLocaleString()}</Text></View>
            </View>
          </>
        )}
      </ScrollView>

      {cartItems.length > 0 && (
        <SafeAreaView edges={['bottom']} className="absolute bottom-16 w-full px-5 bg-[#FAFAFA] pt-4 pb-6">
          <TouchableOpacity 
             onPress={() => navigation.navigate('Payment', { total })}
             className="bg-primary w-full py-4 rounded-full items-center shadow-lg"
          >
            <Text className="text-white font-bold text-lg font-fellix">{t('proceed_to_checkout')}</Text>
          </TouchableOpacity>
        </SafeAreaView>
      )}
    </SafeAreaView>
  );
}