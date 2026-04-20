import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function OnboardingScreen({ navigation }) {
  const { t } = useTranslation();
  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?q=80&w=800&auto=format&fit=crop' }} 
      className="flex-1"
      resizeMode="cover"
    >
      <View className="flex-1 bg-black/40 p-6 justify-end pb-12">
        <TouchableOpacity 
          onPress={() => navigation.replace('MainTabs', { screen: 'Home' })}
          className="absolute top-16 right-6 bg-white/20 px-4 py-1.5 rounded-full"
        >
          <Text className="text-white font-medium font-fellix">{t('skip')}</Text>
        </TouchableOpacity>

        <Text className="text-5xl font-extrabold text-white mb-1 leading-[55px] font-fellix">
          {t('streetwear')}{'\n'}{t('curated')}{'\n'}{t('limited')}
        </Text>
        <Text className="text-white/80 text-base mb-10 mt-2 pr-10 font-fellix">
          {t('onboarding_desc')}
        </Text>

        <TouchableOpacity 
          onPress={() => navigation.replace('MainTabs', { screen: 'Home' })}
          className="bg-white w-full py-4 rounded-full items-center mb-6"
        >
          <Text className="text-primary font-bold text-lg font-fellix">{t('get_started')}</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}