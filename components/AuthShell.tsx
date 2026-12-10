import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View, type ViewStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from './Icon';
import { PressableScale } from './PressableScale';
import { Reveal } from './Reveal';

type Props = {
  title: string;
  subtitle?: string;
  /** Shows a back arrow. Use on pushed screens. */
  back?: boolean;
  children: ReactNode;
  footer?: ReactNode;
};

const shadow: ViewStyle = { shadowColor: '#111111', shadowOpacity: 0.08, shadowRadius: 18, shadowOffset: { width: 0, height: 10 }, elevation: 5 };

/**
 * Shared auth layout: a black hero with the lime logo and title, and a white
 * form card that overlaps the hero. Used by every login/register/reset screen.
 */
export function AuthShell({ title, subtitle, back, children, footer }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-surface">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: insets.bottom + 24 }}>
          <View className="rounded-b-[32px] bg-ink px-6 pb-16" style={{ paddingTop: insets.top + 16 }}>
            <View className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-brand/10" />
            {back ? (
              <PressableScale onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Back" className="-ml-2 h-11 w-11 items-center justify-center">
                <Icon name="chevron-left" size={26} color="#FFFFFF" />
              </PressableScale>
            ) : null}
            <View className={`flex-row items-center gap-3 ${back ? 'mt-1' : 'mt-2'}`}>
              <View className="h-12 w-12 items-center justify-center rounded-2xl bg-brand">
                <Text className="text-xl font-extrabold text-ink">B</Text>
              </View>
              <View>
                <Text className="text-lg font-bold text-white">BillPay</Text>
                <Text className="text-[11px] text-white/60">Pay bills in seconds</Text>
              </View>
            </View>
            <Text className="mt-6 text-[26px] font-bold text-white">{title}</Text>
            {subtitle ? <Text className="mt-1 text-sm leading-5 text-white/60">{subtitle}</Text> : null}
          </View>

          <Reveal style={{ marginTop: -40, paddingHorizontal: 20 }}>
            <View className="rounded-3xl bg-white p-6" style={shadow}>
              {children}
            </View>
          </Reveal>
          {footer ? <View className="mt-6 px-5">{footer}</View> : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
