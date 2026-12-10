import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AuthHeader } from '@/components/AuthHeader';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';

export default function Register() {
  const router = useRouter();
  const [f, setF] = useState({ first: '', last: '', phone: '', email: '', pw: '', ref: '' });
  const [agree, setAgree] = useState(false);
  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }));

  const valid =
    f.first.trim().length > 1 &&
    f.last.trim().length > 1 &&
    f.phone.replace(/\D/g, '').length >= 10 &&
    f.email.includes('@') &&
    f.pw.length >= 6 &&
    agree;

  const submit = () => {
    if (!valid) return;
    router.push({ pathname: '/(auth)/verify-otp', params: { phone: f.phone } });
  };

  return (
    <View className="flex-1 bg-white">
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView className="flex-1" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
          <AuthHeader back title="Create your account" subtitle="It takes less than a minute." />

          <View className="-mt-10 rounded-t-[28px] bg-white px-6 pt-8">
            <Reveal>
              <View className="flex-row gap-3">
                <View className="flex-1"><Field label="First name" value={f.first} onChangeText={set('first')} placeholder="Ada" /></View>
                <View className="flex-1"><Field label="Last name" value={f.last} onChangeText={set('last')} placeholder="Obi" /></View>
              </View>
            </Reveal>

            <Reveal index={1}>
              <Field label="Phone number" value={f.phone} onChangeText={(v) => set('phone')(v.replace(/\D/g, '').slice(0, 11))} keyboardType="phone-pad" prefix="+234" placeholder="8012345678" />
            </Reveal>

            <Reveal index={2}>
              <Field label="Email" value={f.email} onChangeText={set('email')} keyboardType="email-address" autoCapitalize="none" placeholder="you@email.com" />
            </Reveal>

            <Reveal index={3}>
              <Field label="Password" value={f.pw} onChangeText={set('pw')} secureTextEntry reveal placeholder="At least 6 characters" />
            </Reveal>

            <Reveal index={4}>
              <Field label="Referral code (optional)" value={f.ref} onChangeText={set('ref')} autoCapitalize="characters" placeholder="e.g. ADA2026" />
            </Reveal>

            <Reveal index={5}>
              <PressableScale
                onPress={() => setAgree((a) => !a)}
                className="mt-5 flex-row items-start gap-3"
                accessibilityRole="switch"
                accessibilityState={{ checked: agree }}
                accessibilityLabel="Agree to Terms of Service and Privacy Policy"
              >
                <View className={`mt-0.5 h-6 w-6 items-center justify-center rounded-md border-[1.5px] ${agree ? 'border-brand bg-brand' : 'border-line bg-white'}`}>
                  {agree ? <Icon name="check" size={15} color="#111111" /> : null}
                </View>
                <Text className="flex-1 text-[13px] leading-[20px] text-muted">
                  I agree to the <Text className="font-semibold text-brand-dark">Terms of Service</Text> and <Text className="font-semibold text-brand-dark">Privacy Policy</Text>.
                </Text>
              </PressableScale>
            </Reveal>

            <Reveal index={6} style={{ marginTop: 20 }}>
              <Button label="Create account" onPress={submit} disabled={!valid} />
            </Reveal>

            <Reveal index={7} style={{ marginTop: 20 }}>
              <View className="flex-row items-center justify-center">
                <Text className="text-sm text-muted">Already have an account? </Text>
                <PressableScale onPress={() => router.replace('/(auth)/login')} className="h-11 justify-center" accessibilityRole="link">
                  <Text className="text-sm font-semibold text-brand-dark">Log in</Text>
                </PressableScale>
              </View>
            </Reveal>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
