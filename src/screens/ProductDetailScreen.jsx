import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { getProductById } from '../services/ProductService'; 
import { useQuery } from '@tanstack/react-query';
import { setProductDetails, toggleFavorite } from '../modules/shop/ProductSlice';
import { useCartStore } from '../store/useCartStore';

export default function ProductDetailsScreen({ navigation }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const selectedProductId = useSelector(state => state.product.selectedProductId);
  const product = useSelector(state => state.product.selectedProductDetails);
  
  const addToCartZustand = useCartStore(state => state.addToCart);

  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('#6A8068'); 

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const colors = ['#6A8068', '#A25F3A', '#D9C8B4', '#99B8D1', '#E8E1D9', '#C3D898']; 

  const { data: fetchedProductDetails } = useQuery({
    queryKey: ['product', selectedProductId],
    queryFn: () => getProductById(selectedProductId),
    enabled: !!selectedProductId,
  });

  useEffect(() => {
    if (fetchedProductDetails) {
      dispatch(setProductDetails(fetchedProductDetails));
    }
  }, [fetchedProductDetails, dispatch]);

  useEffect(() => {
    // Clear details when unmounting so the old product doesn't flash on next load
    return () => dispatch(setProductDetails(null));
  }, [dispatch]);

  if (!product) {
    return (
      <SafeAreaView className="flex-1 bg-[#FAFAFA] justify-center items-center">
        <ActivityIndicator size="large" color="#1C1B1F" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA]" edges={['top', 'left', 'right']}>
      <ScrollView className="flex-1 px-5 pt-2 pb-24" showsVerticalScrollIndicator={false}>
        <View className="flex-row justify-between items-center mb-6">
          <TouchableOpacity onPress={() => navigation.goBack()} className="p-2">
            <Feather name="chevron-left" size={24} color="#1C1B1F" />
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-primary font-fellix">{t('product_details')}</Text>
            <TouchableOpacity onPress={() => navigation.navigate('MainTabs', { screen: 'Cart' })} className="p-2">
            <Feather name="shopping-bag" size={20} color="#1C1B1F" />
          </TouchableOpacity>
        </View>

        <View className="bg-[#ffffff] rounded-[32px] p-4 mb-6 relative items-center shadow-sm">
          <TouchableOpacity 
            onPress={() => dispatch(toggleFavorite(product.id))}
            className="absolute top-4 right-4 z-10 bg-white/70 p-2 rounded-full"
          >
            <Ionicons 
              name={product.isFavorite ? "heart" : "heart-outline"} 
              size={22} 
              color={product.isFavorite ? "#EF4444" : "#1C1B1F"} 
            />
          </TouchableOpacity>
          
          <Image 
            source={{ uri: product.image }} 
            className="w-full h-[400px] rounded-[24px]"
            resizeMode="cover"
          />
        </View>

        <View className="flex-row justify-between items-start mb-2">
          <Text className="text-2xl font-bold text-primary flex-1 font-fellix">{product.title}</Text>
          <Text className="text-2xl font-bold text-primary font-fellix">{product.price}</Text>
        </View>

        <Text className="text-gray-500 text-sm mb-4 leading-5 font-fellix">
          {product.desc}
        </Text>

        <View className="flex-row items-center mb-6">
          <Ionicons name="star" size={16} color="#FBBF24" />
          <Ionicons name="star" size={16} color="#FBBF24" />
          <Ionicons name="star" size={16} color="#FBBF24" />
          <Ionicons name="star" size={16} color="#FBBF24" />
          <Ionicons name="star-half" size={16} color="#FBBF24" />
          <Text className="ml-2 text-gray-500 text-sm font-fellix">{t('reviews_count')}</Text>
        </View>

        <View className="flex-row justify-between items-center">
          <View className="flex-row gap-2">
            {sizes.map(size => (
              <TouchableOpacity 
                key={size} 
                onPress={() => setSelectedSize(size)}
                className={`w-9 h-9 rounded-full items-center justify-center ${selectedSize === size ? 'bg-primary' : 'bg-secondary'}`}
              >
                <Text className={`font-semibold text-xs font-fellix ${selectedSize === size ? 'text-white' : 'text-primary'}`}>{size}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View className="flex-row gap-1.5 items-center">
            {colors.map(color => (
              <TouchableOpacity 
                key={color} 
                onPress={() => setSelectedColor(color)}
                className={`w-5 h-5 rounded-full items-center justify-center border-2 ${selectedColor === color ? 'border-primary' : 'border-transparent'}`}
              >
                <View style={{ backgroundColor: color }} className="w-3.5 h-3.5 rounded-full" />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} className="absolute bottom-0 w-full px-5 bg-[#FAFAFA] pb-6">
        <TouchableOpacity 
          onPress={() => {
            addToCartZustand({
              id: product.id,
              title: product.title,
              price: product.price,
              image: product.image,
              size: selectedSize,
              color: selectedColor
            });
            navigation.navigate('MainTabs', { screen: 'Cart' });
          }}
          className="bg-primary w-full py-4 rounded-full items-center shadow-lg"
        >
          <Text className="text-white font-bold text-lg font-fellix">{t('add_to_cart')}</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaView>
  );
}