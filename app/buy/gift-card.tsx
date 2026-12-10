import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { Segmented } from '@/components/Segmented';
import { GIFT_CATEGORIES } from '@/lib/data';

export default function GiftCard() {
  const router = useRouter();
  const [mode, setMode] = useState('Buy');

  return (
    <Screen title="Gift cards" back>
      <View className="px-5 pt-4">
        <Reveal>
          <Segmented options={['Buy', 'Sell']} value={mode} onChange={setMode} />
        </Reveal>
        <Reveal index={1} style={{ marginTop: 16 }}>
          <Text className="mb-2.5 text-[13px] font-semibold text-muted">{mode === 'Buy' ? 'Choose a category' : 'Choose the card you want to sell'}</Text>
        </Reveal>
        <View className="flex-row flex-wrap justify-between gap-y-3">
          {GIFT_CATEGORIES.map((c, i) => (
            <Reveal key={c.label} index={i + 2} from="scale" style={{ width: '48.5%' }}>
              <PressableScale accessibilityRole="button" accessibilityLabel={c.label} className="min-h-[104px] items-start gap-3 rounded-2xl bg-white px-3.5 py-[18px]">
                <View className="h-12 w-12 items-center justify-center rounded-[14px] bg-brand-soft">
                  <Icon name={c.icon} size={22} />
                </View>
                <Text className="text-[15px] font-semibold text-ink">{c.label}</Text>
              </PressableScale>
            </Reveal>
          ))}
        </View>
        <Reveal index={9} style={{ marginTop: 16 }}>
          <PressableScale onPress={() => router.push('/(tabs)/history')} accessibilityRole="button" className="h-14 flex-row items-center gap-3 rounded-2xl bg-white px-4">
            <Icon name="clock" size={20} />
            <Text className="flex-1 text-[15px] font-semibold text-ink">Gift card orders</Text>
            <Icon name="chevron-right" size={18} color="#777777" />
          </PressableScale>
        </Reveal>
      </View>
    </Screen>
  );
}
