import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';

export default function MyOrdersScreen({ navigation }) {
  const { t } = useTranslation();
  const orders = useSelector(state => state.product.orders);

  const Step = ({ title, desc, active }) => (
    <View className="flex-row items-start mb-6">
      <View className="items-center mr-4">
        <View className={`w-4 h-4 rounded-full ${active ? 'bg-green-500' : 'bg-gray-300'}`} />
        <View className="w-0.5 h-10 bg-gray-200" />
      </View>
      <View>
        <Text className={`font-bold font-fellix ${active ? 'text-primary' : 'text-gray-400'}`}>{title}</Text>
        <Text className="text-gray-400 text-xs font-fellix">{desc}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA] px-5">
      <View className="flex-row items-center py-4">
        <TouchableOpacity onPress={() => navigation.goBack()}><Feather name="chevron-left" size={24} /></TouchableOpacity>
        <Text className="text-2xl font-bold ml-4 font-fellix">{t('my_orders_title')}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {orders.length === 0 ? (
          <View className="items-center justify-center py-32">
            <Feather name="package" size={80} color="#E5E7EB" />
            <Text className="text-gray-400 text-lg font-medium font-fellix mt-4 text-center">{t('no_orders_yet')}</Text>
          </View>
        ) : (
          orders.map(order => (
            <View key={order.orderId} className="bg-white p-5 rounded-[24px] mb-6 shadow-sm border border-gray-50">
              <View className="flex-row justify-between mb-4">
                 <Text className="font-bold text-gray-400 font-fellix">ID: {order.orderId}</Text>
                 <Text className="font-bold text-primary text-xs font-fellix">{new Date(order.orderDate).toLocaleDateString()}</Text>
              </View>
              
              <View className="mb-6">
                <Step 
                  title={t('day1_processing')} 
                  desc={t('day1_desc')} 
                  active={order.statusTimeline.processing} 
                />
                <Step 
                  title={t('day2_shipped')} 
                  desc={t('day2_desc')} 
                  active={order.statusTimeline.shipped} 
                />
                <Step 
                  title={t('day3_delivered')} 
                  desc={t('day3_desc')} 
                  active={order.statusTimeline.delivered} 
                />
              </View>

              <View className="flex-row justify-between items-center border-t border-gray-100 pt-4">
                <View>
                   <Text className="font-extrabold text-lg font-fellix">{t('total_label')} {(order.total || 0).toLocaleString()}</Text>
                   <Text className="text-xs text-gray-500 font-fellix">{order.paymentMethod} • {order.items.length} {t('items')}</Text>
                </View>
                <Text className="text-green-500 font-bold bg-green-50 px-3 py-1 rounded-full text-xs font-fellix">{t('on_time')}</Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}