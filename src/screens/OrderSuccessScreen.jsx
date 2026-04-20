import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';

export default function OrderSuccessScreen({ navigation }) {
  const { t } = useTranslation();
  return (
    <View className="flex-1 bg-white justify-center items-center px-10">
      <View className="bg-green-100 p-8 rounded-full mb-6">
        <Ionicons name="checkmark-done" size={80} color="#22C55E" />
      </View>
      <Text className="text-3xl font-bold text-primary text-center font-fellix">{t('order_success')}</Text>
      <Text className="text-gray-500 text-center mt-3 text-base font-fellix">
        {t('order_success_desc')}
      </Text>
      
      <TouchableOpacity 
        onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}
        className="bg-primary w-full py-4 rounded-full mt-12 shadow-md"
      >
        <Text className="text-white text-center font-bold text-lg font-fellix">{t('back_to_shopping')}</Text>
      </TouchableOpacity>
    </View>
  );
}