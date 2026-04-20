import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../modules/auth/AuthSlice';
import * as Notifications from 'expo-notifications';

export default function LoginScreen({ navigation }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const registeredUsers = useSelector(state => state.auth.registeredUsers);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');

  const sendOtp = () => {
    if (phoneNumber.length < 10) return alert("Please enter a valid 10-digit mobile number");
    const userFound = registeredUsers.find(u => u.phone === phoneNumber);

    if (!userFound) {
      return alert("Account not found. Please sign up first.");
    }

    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(newOtp);
    console.log('\n=================================\nOTP for Login:', newOtp, '\n=================================\n');
    setOtpSent(true);
    
    Notifications.scheduleNotificationAsync({
      content: {
        title: 'Your OTP Code 🔐',
        body: `Your verification code is ${newOtp}`,
        sound: true,
      },
      trigger: null,
    });
  };

  const handleLogin = () => {
    if (otp !== generatedOtp) {
      return alert("Invalid OTP entered.");
    }
    dispatch(login({ phone: phoneNumber }));
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }} 
          className="px-8" 
          contentContainerClassName="justify-center"
        >
          
          <View className="mb-12">
            <Text className="text-4xl font-bold text-primary font-fellix mb-2">{t('welcome_back')}</Text>
            <Text className="text-gray-400 font-fellix text-base">{t('login_subtitle')}</Text>
          </View>

          <View className="mb-6">
            <Text className="text-gray-400 font-bold mb-3 font-fellix text-[10px]">{t('mobile_number')}</Text>
            <View className="flex-row items-center border border-gray-100 bg-gray-50 rounded-2xl px-4 py-3">
              <Text className="text-gray-500 font-bold mr-3 font-fellix">+91</Text>
              <TextInput 
                placeholder={t('enter_mobile')}
                keyboardType="numeric"
                maxLength={10}
                className="flex-1 text-lg font-fellix text-primary"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                editable={!otpSent}
              />
            </View>
          </View>

          {otpSent ? (
            <>
              <View className="mb-10">
                <Text className="text-gray-400 font-bold mb-3 font-fellix text-[10px]">ENTER OTP</Text>
                <TextInput 
                  placeholder="e.g. 1234"
                  keyboardType="numeric"
                  maxLength={4}
                  className="border border-gray-100 bg-gray-50 rounded-2xl px-4 py-4 font-fellix text-primary"
                  value={otp}
                  onChangeText={setOtp}
                />
              </View>

              <TouchableOpacity 
                onPress={handleLogin}
                className="bg-primary py-4 rounded-full items-center shadow-lg"
              >
                <Text className="text-white font-bold text-lg font-fellix">Verify & Login</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity 
              onPress={sendOtp}
              className="bg-primary py-4 rounded-full items-center shadow-lg"
            >
              <Text className="text-white font-bold text-lg font-fellix">Send OTP</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity onPress={() => navigation.navigate('SignUp')} className="mt-10 items-center">
            <Text className="text-gray-400 font-fellix">{t('no_account')} <Text className="text-primary font-bold">{t('sign_up')}</Text></Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
