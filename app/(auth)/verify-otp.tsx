import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AuthHeader } from '@/components/AuthHeader';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';

export default function VerifyOtp() {
  const router = useRouter();
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const [code, setCode] = useState('');
  const valid = code.replace(/\D/g, '').length === 6;

  return (
    <View className="flex-1 bg-white">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView className="flex-1" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
          <AuthHeader back title="Verify your phone" subtitle="One last step to secure your account." />

          <View className="-mt-10 rounded-t-[28px] bg-white px-6 pt-8">
            <Reveal>
              <Text className="text-[15px] leading-[22px] text-muted">
                Enter the 6-digit code we sent to <Text className="font-semibold text-ink">{phone || 'your phone'}</Text>.
              </Text>
            </Reveal>

            <Reveal index={1}>
              <Field label="Verification code" value={code} onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 6))} keyboardType="number-pad" maxLength={6} placeholder="000000" />
            </Reveal>

            <Reveal index={2} style={{ marginTop: 24 }}>
              <Button label="Verify and continue" disabled={!valid} onPress={() => router.replace('/(tabs)')} />
            </Reveal>

            <Reveal index={3} style={{ marginTop: 12 }}>
              <View className="flex-row items-center justify-center">
                <Text className="text-sm text-muted">Didn't get it? </Text>
                <PressableScale className="h-11 justify-center" accessibilityRole="button">
                  <Text className="text-sm font-semibold text-brand-dark">Resend code</Text>
                </PressableScale>
              </View>
            </Reveal>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
