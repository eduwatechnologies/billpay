import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AuthHeader } from '@/components/AuthHeader';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';

export default function ResetPassword() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [code, setCode] = useState('');
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const valid = code.replace(/\D/g, '').length === 6 && pw.length >= 6 && pw === confirm;

  return (
    <View className="flex-1 bg-white">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView className="flex-1" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
          <AuthHeader back title="Reset password" subtitle="Enter the code and choose a new password." />

          <View className="-mt-10 rounded-t-[28px] bg-white px-6 pt-8">
            <Reveal>
              <Text className="text-[15px] leading-[22px] text-muted">
                We sent a 6-digit code to <Text className="font-semibold text-ink">{id || 'your account'}</Text>. Enter it below with your new password.
              </Text>
            </Reveal>

            <Reveal index={1}>
              <Field label="Reset code" value={code} onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 6))} keyboardType="number-pad" maxLength={6} placeholder="000000" />
            </Reveal>

            <Reveal index={2}>
              <Field label="New password" value={pw} onChangeText={setPw} secureTextEntry reveal placeholder="At least 6 characters" />
            </Reveal>

            <Reveal index={3}>
              <Field label="Confirm password" value={confirm} onChangeText={setConfirm} secureTextEntry reveal />
            </Reveal>

            {pw.length > 0 && confirm.length > 0 && pw !== confirm ? (
              <Reveal index={4}>
                <Text className="mt-2 text-[13px] text-danger">Passwords do not match.</Text>
              </Reveal>
            ) : null}

            <Reveal index={5} style={{ marginTop: 20 }}>
              <Button label="Reset password" disabled={!valid} onPress={() => router.replace('/(auth)/login')} />
            </Reveal>

            <Reveal index={6} style={{ marginTop: 12 }}>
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
