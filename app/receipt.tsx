import { useEffect } from 'react';
import { Share, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSpring } from 'react-native-reanimated';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { naira } from '@/lib/data';

const LOOK = {
  success: { title: 'Transaction successful', icon: 'check', color: '#0B7A43', bg: '#E3F5EA', label: 'Successful' },
  pending: { title: 'Transaction pending', icon: 'clock', color: '#8A5A00', bg: '#FFF1D6', label: 'Pending' },
  failed: { title: 'Transaction failed', icon: 'x', color: '#B42318', bg: '#FDE7E5', label: 'Failed' },
} as const;

function Line({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <View className="flex-row justify-between gap-4">
      <Text className="text-sm text-muted">{label}</Text>
      <Text className={`text-right text-sm text-ink ${bold ? 'font-bold' : 'font-semibold'}`}>{value}</Text>
    </View>
  );
}

export default function Receipt() {
  const router = useRouter();
  const p = useLocalSearchParams<{ service?: string; phone?: string; amount?: string; status?: keyof typeof LOOK }>();
  const look = LOOK[p.status ?? 'success'] ?? LOOK.success;
  const pop = useSharedValue(0);

  useEffect(() => {
    pop.value = withDelay(150, withSpring(1, { damping: 9, stiffness: 140 }));
    if ((p.status ?? 'success') === 'success') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [p.status, pop]);

  const popStyle = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }], opacity: pop.value }));
  const amount = naira(Number(p.amount ?? 0));

  return (
    <Screen
      title="Receipt"
      footer={
        <View className="gap-3">
          <Button label="Share receipt" icon="share-2" onPress={() => Share.share({ message: `${p.service ?? 'Payment'} · ${amount} · ${look.label}` })} />
          <Button label="Done" variant="outline" onPress={() => router.replace('/(tabs)')} />
        </View>
      }
    >
      <View className="px-5 pt-2">
        <View className="items-center py-5">
          <Animated.View style={popStyle} className="h-16 w-16 items-center justify-center rounded-full">
            <View className="h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: look.bg }}>
              <Icon name={look.icon} size={32} color={look.color} />
            </View>
          </Animated.View>
          <Reveal index={2}>
            <Text className="mt-3 text-center text-[15px] font-semibold" style={{ color: look.color }}>{look.title}</Text>
            <Text className="mt-1 text-center text-[32px] font-bold text-ink">{amount}</Text>
          </Reveal>
        </View>
        <Reveal index={3}>
          <View className="gap-3.5 rounded-2xl bg-white p-4">
            <Line label="Service" value={p.service ?? 'MTN airtime'} />
            <Line label="Details" value={p.phone ?? '08012345678'} />
            <Line label="Reference" value="[REFERENCE]" />
            <Line label="Date" value="[DATE], [TIME]" />
            <Line label="Paid with" value="Wallet" />
            <Line label="Status" value={look.label} bold />
          </View>
        </Reveal>
      </View>
    </Screen>
  );
}
