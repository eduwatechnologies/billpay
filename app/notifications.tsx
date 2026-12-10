import { useState } from 'react';
import { Text, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { NOTIFICATIONS } from '@/lib/data';

const TONE = {
  success: { bg: 'bg-success-soft', color: '#84A900' },
  warn: { bg: 'bg-warn-soft', color: '#8A5A00' },
  brand: { bg: 'bg-brand-soft', color: '#8EAF00' },
} as const;

export default function Notifications() {
  const [items, setItems] = useState(NOTIFICATIONS);
  const markAll = () => setItems((l) => l.map((n) => ({ ...n, unread: false })));
  const read = (id: string) => setItems((l) => l.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  let step = 0;

  return (
    <Screen
      title="Notifications"
      back
      action={
        <PressableScale onPress={markAll} accessibilityRole="button" className="h-11 justify-center px-2">
          <Text className="text-sm font-semibold text-brand-dark">Mark all read</Text>
        </PressableScale>
      }
    >
      <View className="px-5 pt-3">
        {(['Today', 'Earlier'] as const).map((g) => (
          <View key={g}>
            <Text className="mx-1 mb-2.5 mt-1.5 text-[13px] font-bold text-muted">{g}</Text>
            {items
              .filter((n) => n.group === g)
              .map((n) => {
                const t = TONE[n.tone];
                return (
                  <Reveal key={n.id} index={step++} from="right" style={{ marginBottom: 8 }}>
                    <PressableScale onPress={() => read(n.id)} accessibilityRole="button" className="flex-row items-start gap-3 rounded-2xl bg-white px-3.5 py-3">
                      <View className={`h-11 w-11 items-center justify-center rounded-full ${t.bg}`}>
                        <Icon name={n.icon} size={20} color={t.color} />
                      </View>
                      <View className="flex-1">
                        <Text className="text-sm font-semibold text-ink">{n.title}</Text>
                        <Text className="mt-0.5 text-[13px] leading-[18px] text-muted">{n.body}</Text>
                        <Text className="mt-1 text-xs text-muted">{n.time}</Text>
                      </View>
                      <View className={`mt-1.5 h-2 w-2 rounded-full ${n.unread ? 'bg-brand' : 'bg-transparent'}`} />
                    </PressableScale>
                  </Reveal>
                );
              })}
          </View>
        ))}
      </View>
    </Screen>
  );
}
