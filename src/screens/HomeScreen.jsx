import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Image, ScrollView, TouchableOpacity, ActivityIndicator, Modal, TouchableWithoutFeedback } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../services/ProductService';
import { setProducts, setSelectedProductId, toggleFavorite } from '../modules/shop/ProductSlice';

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.products);
  const user = useSelector((state) => state.auth.user);
  const orders = useSelector((state) => state.product.orders);
  const hasUnreadNotifications = useSelector((state) => state.product.hasUnreadNotifications);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { t, i18n } = useTranslation();
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  // Generate notifications from orders
  const notifications = orders.flatMap(order => {
    let notifs = [];
    if (order.statusTimeline.processing) notifs.push({ id: `${order.orderId}-1`, text: `Order ${order.orderId} is processing`, time: order.orderDate });
    if (order.statusTimeline.shipped) notifs.push({ id: `${order.orderId}-2`, text: `Order ${order.orderId} has been shipped`, time: order.orderDate });
    if (order.statusTimeline.delivered) notifs.push({ id: `${order.orderId}-3`, text: `Order ${order.orderId} has been delivered`, time: order.orderDate });
    return notifs;
  }).sort((a, b) => new Date(b.time) - new Date(a.time));

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setShowLangDropdown(false);
  };

  const { data: fetchedProducts, isLoading, isError, refetch } = useQuery({
    queryKey: ['products', activeCategory, searchQuery],
    queryFn: () => getProducts({ 
      category: activeCategory, 
      search: searchQuery 
    }),
    staleTime: 1000 * 60 * 5, // 5 minutes cache
    gcTime: 1000 * 60 * 30, // 30 minutes garbage collection
    retry: 1, // Don't retry too many times to keep it fast
  });


  useEffect(() => {
    if (fetchedProducts) {
      dispatch(setProducts(fetchedProducts));
    }
  }, [fetchedProducts, dispatch]);

  // Updated categories to use official vector icons instead of emojis
  const categories = [
    {
      name: 'All',
      type: 'icon',
      icon: <Ionicons name="grid-outline" size={20} color="black" />
    },
    {
      name: 'Hoodie',
      type: 'icon',
      icon: <Ionicons name="shirt-sharp" size={20} color="black" />
    },
    {
      name: 'Sneaker',
      type: 'icon',
      icon: <MaterialCommunityIcons name="shoe-sneaker" size={20} />
    },
    {
      name: 'Face Cap',
      type: 'icon',
      icon: <MaterialCommunityIcons name="hat-fedora" size={20} /> // Best matching vector for cap
    },
  ];

  const filteredProducts = products.filter(p =>
    (activeCategory === 'All' || p.category === activeCategory) &&
    (p.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleProductClick = (id) => {
    dispatch(setSelectedProductId(id));
    navigation.navigate('ProductDetails');
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAFA]" edges={['top', 'left', 'right']}>
      <ScrollView className="flex-1 px-5 pt-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-gray-400 font-fellix text-sm">{t('welcome') || 'Welcome,'}</Text>
            <Text className="text-xl font-bold text-primary font-fellix">{user?.name || t('user') || 'User'}</Text>
          </View>
          <View className="flex-row gap-2 items-center">
            {/* Language Switch */}
            <TouchableOpacity
              onPress={() => setShowLangDropdown(true)}
              className="px-3 py-2 bg-white rounded-full shadow-sm flex-row items-center"
            >
              <Text className="font-semibold text-primary uppercase">{i18n.language || 'ea'}</Text>
              <Feather name="chevron-down" size={16} color="#1C1B1F" style={{ marginLeft: 4 }} />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('MainTabs', { screen: 'Cart' })} className="p-2 bg-white rounded-full shadow-sm">
              <Feather name="shopping-bag" size={20} color="#1C1B1F" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Notifications')} className="p-2 bg-white rounded-full shadow-sm relative">
              <Feather name="bell" size={20} color="#1C1B1F" />
              {hasUnreadNotifications && (
                <View className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
              )}
            </TouchableOpacity>
          </View>
        </View>

        <Modal visible={showLangDropdown} transparent={true} animationType="fade">
          <TouchableWithoutFeedback onPress={() => setShowLangDropdown(false)}>
            <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.2)' }} />
          </TouchableWithoutFeedback>
          <View className="absolute top-24 right-5 bg-white rounded-xl shadow-lg w-32 overflow-hidden border border-gray-100">
            <TouchableOpacity onPress={() => changeLanguage('ea')} className="px-4 py-3 border-b border-gray-50 flex-row justify-between items-center bg-white">
              <Text className="font-medium text-primary">English</Text>
              {i18n.language === 'ea' && <Feather name="check" size={16} color="#10B981" />}
            </TouchableOpacity>
            <TouchableOpacity onPress={() => changeLanguage('ha')} className="px-4 py-3 border-b border-gray-50 flex-row justify-between items-center bg-white">
              <Text className="font-medium text-primary">Hindi</Text>
              {i18n.language === 'ha' && <Feather name="check" size={16} color="#10B981" />}
            </TouchableOpacity>
            <TouchableOpacity onPress={() => changeLanguage('ta')} className="px-4 py-3 flex-row justify-between items-center bg-white">
              <Text className="font-medium text-primary">Tamil</Text>
              {i18n.language === 'ta' && <Feather name="check" size={16} color="#10B981" />}
            </TouchableOpacity>
          </View>
        </Modal>

        <Text className="text-3xl font-semibold text-primary mb-6 leading-10 font-fellix">
          {t('discover_sales') || `Discover attractive \n discount sales`}
        </Text>

        <View className="flex-row items-center bg-white h-14 rounded-2xl px-4 shadow-sm mb-6">
          <Feather name="search" size={20} color="#9CA3AF" />
          <TextInput
            placeholder={t('search') || "Search"}
            className="flex-1 ml-3 text-base text-primary font-fellix"
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <View style={{ transform: [{ rotate: '90deg' }] }}>
            <Feather name="sliders" size={22} color="#1C1B1F" />
          </View>
        </View>

        {/* Banner: Fixed height with centered, larger image */}
        <View className="bg-secondary rounded-[32px] p-6 flex-row items-center justify-between mb-8 overflow-hidden h-34">
          <View className="flex-1 z-10 pr-4">
            <Text className="text-xl font-medium text-primary mb-4 font-fellix">
              {t('buy_1_hoodie')}{'\n'}{t('get_45_off')}
            </Text>
            <TouchableOpacity className="bg-white py-2 px-4 rounded-full self-start flex-row items-center shadow-sm">
              <Text className="text-sm font-medium mr-2 text-primary font-fellix">{t('shop_now')}</Text>
              <Feather name="arrow-right" size={16} color="#1C1B1F" />
            </TouchableOpacity>
          </View>

          <Image
            source={require('../assets/hood.jpeg')}
            className="w-40 h-full rounded-2xl mt-14"
            resizeMode="contain"
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.name} onPress={() => setActiveCategory(cat.name)}
              className={`flex-row items-center px-2 py-1 rounded-full mr-3 ${activeCategory === cat.name ? 'bg-primary' : 'bg-transparent'}`}
            >
              <View
                className={`mr-2 rounded-full items-center justify-center overflow-hidden ${activeCategory === cat.name ? 'bg-white/80' : 'bg-secondary'}`}
                style={{ width: 30, height: 30 }}
              >
                {React.isValidElement(cat.icon)
                  ? React.cloneElement(cat.icon, {
                    color: activeCategory === cat.name ? 'white' : '#1C1B1F'
                  })
                  : null
                }
              </View>
              <Text className={`font-medium font-fellix ${activeCategory === cat.name ? 'text-white' : 'text-primary'}`}>{t(cat.name.toLowerCase().replace(' ', '_'))}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {isLoading && products.length === 0 ? (
          <View className="py-20">
            <ActivityIndicator size="large" color="#1C1B1F" />
            <Text className="text-center mt-4 text-gray-400 font-fellix">{t('loading_products') || 'Loading Products...'}</Text>
          </View>
        ) : products.length === 0 ? (
          <View className="items-center justify-center py-20 px-10">
            <Feather name="package" size={40} color="#9CA3AF" />
            <Text className="text-gray-400 text-lg font-medium mt-4 text-center font-fellix">No products available.</Text>
            <TouchableOpacity onPress={() => refetch()} className="mt-4"><Text className="text-primary">Tap to retry API</Text></TouchableOpacity>
          </View>
        ) : filteredProducts.length === 0 ? (
          <View className="items-center justify-center py-20">
            <Text className="text-gray-400 text-lg font-medium font-fellix">{t('product_not_found')}</Text>
          </View>
        ) : (
          <View className="flex-row flex-wrap justify-between pb-32">
            {filteredProducts.map((product) => (
              <TouchableOpacity
                key={product.id}
                onPress={() => handleProductClick(product.id)}
                className="w-[48%] bg-[#ffffff] rounded-[24px] p-4 mb-4 relative shadow-sm"
              >
                <TouchableOpacity onPress={() => dispatch(toggleFavorite(product.id))} className="absolute top-3 right-3 z-10 bg-white/60 p-1.5 rounded-full">
                  <Ionicons name={product.isFavorite ? "heart" : "heart-outline"} size={18} color={product.isFavorite ? "#EF4444" : "#1C1B1F"} />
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