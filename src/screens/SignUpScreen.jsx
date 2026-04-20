import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, login } from '../modules/auth/AuthSlice';
import * as Notifications from 'expo-notifications';

export default function SignUpScreen({ navigation }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const registeredUsers = useSelector((state) => state.auth.registeredUsers);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');

  const sendOtp = () => {
    if (!formData.name || !formData.phone || !formData.email) {
      return alert("Please fill all details completely.");
    }

    // Strict 10-digit numeric validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone)) {
      return alert("Please enter a valid 10-digit mobile number containing only numbers.");
    }

    // Strict email formatting validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return alert("Please enter a valid email address.");
    }

    const existing = registeredUsers.find(u => u.phone === formData.phone);
    if (existing) {
      return alert("User already exists with this phone number. Please login.");
    }
    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(newOtp);
    console.log('\n=================================\nOTP for Sign Up:', newOtp, '\n=================================\n');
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

  const handleSignUp = () => {
    if (otp !== generatedOtp) {
      return alert("Invalid OTP entered.");
    }
    dispatch(registerUser(formData));
    dispatch(login({ phone: formData.phone }));
    alert("Account created successfully!");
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
            <Text className="text-4xl font-bold text-primary font-fellix mb-2">{t('create_account')}</Text>
            <Text className="text-gray-400 font-fellix text-base text-xs">{t('signup_subtitle')}</Text>
          </View>

          <View className="mb-6">
            <Text className="text-gray-400 font-bold mb-3 font-fellix text-[10px]">{t('full_name')}</Text>
            <TextInput 
              placeholder={t('john_doe')}
              className="border border-gray-100 bg-gray-50 rounded-2xl px-4 py-4 font-fellix text-primary"
              onChangeText={(txt) => setFormData({...formData, name: txt})}
              editable={!otpSent}
            />
          </View>

          <View className="mb-6">
            <Text className="text-gray-400 font-bold mb-3 font-fellix text-[10px]">EMAIL ADDRESS</Text>
            <TextInput 
              placeholder="johndoe@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              className="border border-gray-100 bg-gray-50 rounded-2xl px-4 py-4 font-fellix text-primary"
              onChangeText={(txt) => setFormData({...formData, email: txt})}
              editable={!otpSent}
            />
          </View>

          <View className="mb-6">
            <Text className="text-gray-400 font-bold mb-3 font-fellix text-[10px]">{t('mobile_number')}</Text>
            <TextInput 
              placeholder={t('enter_mobile')}
              keyboardType="numeric"
              maxLength={10}
              className="border border-gray-100 bg-gray-50 rounded-2xl px-4 py-4 font-fellix text-primary"
              onChangeText={(txt) => setFormData({...formData, phone: txt})}
              editable={!otpSent}
            />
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
                  onChangeText={setOtp}
                />
              </View>

              <TouchableOpacity 
                onPress={handleSignUp}
                className="bg-primary py-4 rounded-full items-center shadow-lg mt-4"
              >
                <Text className="text-white font-bold text-lg font-fellix">Verify & Sign Up</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity 
              onPress={sendOtp}
              className="bg-primary py-4 rounded-full items-center shadow-lg mt-4"
            >
              <Text className="text-white font-bold text-lg font-fellix">Send OTP</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity onPress={() => navigation.navigate('Login')} className="mt-10 items-center">
            <Text className="text-gray-400 font-fellix">{t('already_have_account')} <Text className="text-primary font-bold">{t('login')}</Text></Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
