import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../modules/auth/AuthSlice';

export default function ProfileScreen({ navigation }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const initials = user?.name ? user.name.charAt(0).toUpperCase() : 'U';
  
  // Custom Row Component for consistent styling
  const ProfileItem = ({ icon, title, onPress, isLogout = false }) => (
    <TouchableOpacity 
      onPress={onPress}
      className={`flex-row items-center p-4 rounded-2xl mb-4 ${
        isLogout ? 'bg-red-50' : 'bg-white shadow-sm border border-gray-50'
      }`}
    >
      <View className={`p-2.5 rounded-full mr-4 ${isLogout ? 'bg-red-100' : 'bg-secondary'}`}>
        {icon}
      </View>
      <Text className={`flex-1 text-base font-semibold font-fellix ${isLogout ? 'text-red-500' : 'text-primary'}`}>
        {title}
      </Text>
      {!isLogout && <Feather name="chevron-right" size={20} color="#9CA3AF" />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA]" edges={['top', 'left', 'right']}>
      <ScrollView className="flex-1 px-5 pt-6" showsVerticalScrollIndicator={false}>
        
        {/* Profile Header */}
        <View className="items-center mb-10">
          <View className="relative">
            <View className="w-32 h-32 rounded-full bg-primary items-center justify-center border-4 border-white shadow-md">
                <Text className="text-white text-5xl font-bold font-fellix">{initials}</Text>
            </View>
            <TouchableOpacity className="absolute bottom-1 right-1 bg-white p-2.5 rounded-full border-2 border-primary shadow-sm">
              <Feather name="edit-2" size={16} color="#1C1B1F" />
            </TouchableOpacity>
          </View>
          
          <Text className="text-2xl font-bold text-primary mt-4 font-fellix">{user?.name || t('user')}</Text>
        </View>

        {/* Options Section */}
        <View className="pb-32">
          <Text className="text-gray-400 text-xs font-bold uppercase mb-4 ml-1 tracking-widest font-fellix">
            {t('account_settings')}
          </Text>

          {/* Edit Profile Option */}
          <ProfileItem 
            icon={<Feather name="user" size={20} color="#1C1B1F" />} 
            title={t('edit_profile')} 
            onPress={() => console.log('Navigate to Edit')} 
          />

          {/* Address Option */}
          <ProfileItem 
            icon={<Ionicons name="location-outline" size={22} color="#1C1B1F" />} 
            title={t('shipping_address')} 
            onPress={() => console.log('Navigate to Address')} 
          />

          {/* My Orders (Related Option) */}
          <ProfileItem 
            icon={<Feather name="shopping-bag" size={20} color="#1C1B1F" />} 
            title={t('my_orders')} 
            onPress={() => navigation.navigate('MyOrders')} 
          />

          {/* Help & Support */}
          <ProfileItem 
            icon={<MaterialCommunityIcons name="headphones" size={20} color="#1C1B1F" />} 
            title={t('help_support')} 
            onPress={() => console.log('Support')} 
          />

          <View className="h-[1px] bg-gray-100 my-4 mx-2" />

          {/* Logout Option */}
          <ProfileItem 
            icon={<Feather name="log-out" size={20} color="#EF4444" />} 
            title={t('log_out')} 
            isLogout={true}
            onPress={() => dispatch(logout())} 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}