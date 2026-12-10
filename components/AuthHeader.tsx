import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from './Icon';
import { PressableScale } from './PressableScale';
import { Reveal } from './Reveal';

type Props = {
  title: string;
  subtitle?: string;
  /** Shows a back arrow inside the dark panel. */
  back?: boolean;
  children?: ReactNode;
};

/**
 * The black hero panel used across the auth flow: a rounded dark header with
 * the lime logo lockup, a headline and an optional back arrow. Screens overlap
 * a white card onto its bottom edge.
 */
export function AuthHeader({ title, subtitle, back, children }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View className="rounded-b-[32px] bg-ink px-6 pb-16" style={{ paddingTop: insets.top + 12 }}>
      {/* Lime accent glow */}
      <View className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-brand/10" />

      {back ? (
        <PressableScale
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back"
          className="mb-4 h-11 w-11 items-center justify-center rounded-full bg-white/10"
        >
          <Icon name="chevron-left" size={24} color="#FFFFFF" />
        </PressableScale>
      ) : null}

      <Reveal from="scale">
        <View className="flex-row items-center gap-3">
          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-brand">
            <Text className="text-[20px] font-extrabold text-ink">B</Text>
          </View>
          <View>
            <Text className="text-lg font-bold text-white">BillPay</Text>
            <Text className="text-xs text-white/60">Bills, data &amp; transfers</Text>
          </View>
        </View>
      </Reveal>

      <Reveal index={1} style={{ marginTop: 24 }}>
        <Text className="text-[26px] font-bold text-white">{title}</Text>
        {subtitle ? <Text className="mt-1.5 text-[15px] leading-[22px] text-white/60">{subtitle}</Text> : null}
      </Reveal>

      {children}
    </View>
  );
}
