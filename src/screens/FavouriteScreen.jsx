import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { toggleFavorite, setSelectedProductId } from '../modules/shop/ProductSlice';

export default function FavouriteScreen({ navigation }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.products);
  const favoriteProducts = products.filter(p => p.isFavorite);

  const handleProductClick = (id) => {
    dispatch(setSelectedProductId(id));
    navigation.navigate('ProductDetails');
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA]" edges={['top', 'left', 'right']}>
      <View className="flex-row justify-between items-center px-5 pt-2 mb-6">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
          <Feather name="chevron-left" size={24} color="#1C1B1F" />
        </TouchableOpacity>
        <Text className="text-xl font-semibold text-primary font-fellix">{t('favs')}</Text>
        <View className="w-10" /> 
      </View>

      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        {favoriteProducts.length === 0 ? (
          <View className="items-center justify-center py-32">
            <Ionicons name="heart-outline" size={80} color="#E5E7EB" />
            <Text className="text-gray-400 text-lg font-medium font-fellix mt-4 text-center">{t('no_favorites_yet')}</Text>
          </View>
        ) : (
          <View className="flex-row flex-wrap justify-between pb-32">
            {favoriteProducts.map((product) => (
              <TouchableOpacity
                key={product.id}
                onPress={() => handleProductClick(product.id)}
                className="w-[48%] bg-[#ffffff] rounded-[24px] p-4 mb-4 relative shadow-sm"
              >
                <TouchableOpacity 
                   onPress={() => dispatch(toggleFavorite(product.id))} 
                   className="absolute top-3 right-3 z-10 bg-white/60 p-1.5 rounded-full"
                >
                  <Ionicons name="heart" size={18} color="#EF4444" />
                </TouchableOpacity>
                <Image source={{ uri: product.image }} className="w-full h-40 rounded-xl mb-4" />
                <Text className="text-base font-semibold text-primary mb-1 font-fellix" numberOfLines={1}>{product.title}</Text>
                <Text className="text-xs text-gray-500 mb-2 font-fellix">{t('classic_adjustable')}</Text>
                <View className="flex-row justify-between items-center mt-1">
                  <Text className="text-lg font-bold text-primary font-fellix">{product.price}</Text>
                  <TouchableOpacity className="p-1"><Feather name="shopping-cart" size={18} color="#9CA3AF" /></TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
