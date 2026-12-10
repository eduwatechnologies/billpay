import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as LocalAuthentication from 'expo-local-authentication';
import { AuthHeader } from '@/components/AuthHeader';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { biometricReady, rememberAccount, rememberedAccount } from '@/lib/biometrics';

export default function Login() {
  const router = useRouter();
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');
  const [touched, setTouched] = useState(false);
  const [bioReady, setBioReady] = useState(false);
  const [bioAccount, setBioAccount] = useState<string | null>(null);
  const [bioBusy, setBioBusy] = useState(false);
  const [bioError, setBioError] = useState('');

  const idError = touched && id.trim().length < 6 ? 'Enter the phone number or email on your account.' : '';
  const pwError = touched && pw.length < 6 ? 'Password must be at least 6 characters.' : '';
  const valid = id.trim().length >= 6 && pw.length >= 6;

  useEffect(() => {
    let active = true;
    (async () => {
      const [ready, account] = await Promise.all([biometricReady(), rememberedAccount()]);
      if (!active) return;
      setBioReady(ready);
      if (account) {
        setBioAccount(account);
        setId(account);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const enter = () => {
    if (!valid) {
      setTouched(true);
      return;
    }
    void rememberAccount(id.trim());
    router.replace('/(tabs)');
  };

  const biometric = async () => {
    if (!bioReady || !bioAccount || bioBusy) return;
    setBioBusy(true);
    setBioError('');
    try {
      const r = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Log in to BillPay',
        cancelLabel: 'Use password',
      });
      if (r.success) {
        router.replace('/(tabs)');
      } else if (r.error !== 'user_cancel' && r.error !== 'system_cancel') {
        setBioError('Biometric login failed. Please try again.');
      }
    } catch {
      setBioError('Biometric login is unavailable right now.');
    } finally {
      setBioBusy(false);
    }
  };

  return (
    <View className="flex-1 bg-white">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView className="flex-1" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
          <AuthHeader title="Welcome back" subtitle="Log in to keep paying bills in seconds." />

          <View className="-mt-10 rounded-t-[28px] bg-white px-6 pt-8">
            <Reveal>
              <Field label="Phone number or email" value={id} onChangeText={setId} autoCapitalize="none" keyboardType="email-address" placeholder="08012345678" />
              {idError ? <Text className="mt-1.5 text-[13px] text-danger">{idError}</Text> : null}
            </Reveal>

            <Reveal index={1}>
              <Field label="Password" value={pw} onChangeText={setPw} secureTextEntry reveal placeholder="At least 6 characters" />
              {pwError ? <Text className="mt-1.5 text-[13px] text-danger">{pwError}</Text> : null}
            </Reveal>

            <View className="items-end">
              <PressableScale onPress={() => router.push('/(auth)/forgot-password')} className="h-11 justify-center" accessibilityRole="button">
                <Text className="text-sm font-semibold text-brand-dark">Forgot password?</Text>
              </PressableScale>
            </View>

            <Reveal index={2} style={{ gap: 14, marginTop: 4 }}>
              <Button label="Log in" onPress={enter} />
              {bioReady ? (
                <>
                  <View className="flex-row items-center gap-3">
                    <View className="h-px flex-1 bg-line" />
                    <Text className="text-xs text-muted">or</Text>
                    <View className="h-px flex-1 bg-line" />
                  </View>
                  <Button
                    label={bioBusy ? 'Verifying…' : 'Use biometrics'}
                    variant="outline"
                    icon="shield"
                    onPress={biometric}
                    disabled={!bioAccount || bioBusy}
                  />
                  {!bioAccount ? (
                    <Text className="text-center text-xs text-muted">Log in once to enable biometric login.</Text>
                  ) : null}
                  {bioError ? <Text className="text-center text-[13px] text-danger">{bioError}</Text> : null}
                </>
              ) : null}
            </Reveal>

            <Reveal index={3} style={{ marginTop: 24 }}>
              <View className="flex-row items-center justify-center">
                <Text className="text-sm text-muted">New here? </Text>
                <PressableScale onPress={() => router.push('/(auth)/register')} className="h-11 justify-center" accessibilityRole="link">
                  <Text className="text-sm font-semibold text-brand-dark">Create account</Text>
                </PressableScale>
              </View>
            </Reveal>

            <View className="mt-2 flex-row items-center justify-center gap-1.5 pb-2">
              <Icon name="lock" size={13} color="#9A9A9A" />
              <Text className="text-xs text-muted">Your details are encrypted and secure</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
