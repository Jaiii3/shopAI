import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { markNotificationsAsRead } from '../modules/shop/ProductSlice';

export default function NotificationsScreen({ navigation }) {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const orders = useSelector((state) => state.product.orders);

  React.useEffect(() => {
    dispatch(markNotificationsAsRead());
  }, [dispatch]);

  // Generate notifications from orders
  const notifications = orders.flatMap(order => {
    let notifs = [];
    if (order.statusTimeline.processing) notifs.push({ id: `${order.orderId}-1`, text: `Order ${order.orderId} is processing`, time: order.orderDate });
    if (order.statusTimeline.shipped) notifs.push({ id: `${order.orderId}-2`, text: `Order ${order.orderId} has been shipped`, time: order.orderDate });
    if (order.statusTimeline.delivered) notifs.push({ id: `${order.orderId}-3`, text: `Order ${order.orderId} has been delivered`, time: order.orderDate });
    return notifs;
  }).sort((a, b) => new Date(b.time) - new Date(a.time));

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA] px-5">
      <View className="flex-row items-center py-4 border-b border-gray-100 mb-4">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 -ml-2">
          <Feather name="chevron-left" size={24} color="#1C1B1F" />
        </TouchableOpacity>
        <Text className="text-xl font-bold ml-2 font-fellix text-primary">Notifications</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {notifications.length === 0 ? (
          <View className="items-center justify-center py-32 mt-10">
            <View className="bg-gray-100 p-6 rounded-full mb-4">
              <Feather name="bell-off" size={40} color="#E5E7EB" />
            </View>
            <Text className="text-gray-400 text-lg font-medium font-fellix">No notifications</Text>
          </View>
        ) : (
          notifications.map((notif) => (
            <View key={notif.id} className="bg-white p-4 rounded-2xl mb-4 shadow-sm border border-gray-50 flex-row items-start">
              <View className="bg-primary/10 p-3 rounded-full mr-4">
                <Feather name="package" size={20} color="#1C1B1F" />
              </View>
              <View className="flex-1">
                <Text className="text-base font-semibold text-primary leading-6 font-fellix">{notif.text}</Text>
                <Text className="text-sm text-gray-400 mt-2 font-fellix">{new Date(notif.time).toLocaleString()}</Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
