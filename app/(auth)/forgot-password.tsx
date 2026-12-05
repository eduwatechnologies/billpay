import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AuthHeader } from '@/components/AuthHeader';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Reveal } from '@/components/Reveal';

export default function ForgotPassword() {
  const router = useRouter();
  const [id, setId] = useState('');
  const valid = id.trim().length >= 6;

  return (
    <View className="flex-1 bg-white">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView className="flex-1" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
          <AuthHeader back title="Forgot password?" subtitle="We'll send you a 6-digit code to reset it." />

          <View className="-mt-10 rounded-t-[28px] bg-white px-6 pt-8">
            <Reveal>
              <Text className="text-[15px] leading-[22px] text-muted">
                Enter the phone number or email on your account and we will send you a code to reset your password.
              </Text>
            </Reveal>

            <Reveal index={1}>
              <Field label="Phone number or email" value={id} onChangeText={setId} autoCapitalize="none" keyboardType="email-address" placeholder="08012345678" />
            </Reveal>

            <Reveal index={2} style={{ marginTop: 24 }}>
              <Button
                label="Send reset code"
                disabled={!valid}
                onPress={() => router.push({ pathname: '/(auth)/reset-password', params: { id } })}
              />
            </Reveal>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
