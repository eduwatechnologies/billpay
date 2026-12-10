import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { StatusBadge } from '@/components/StatusBadge';
import { TRANSACTIONS } from '@/lib/data';

const FILTERS = ['All', 'Airtime', 'Data', 'Bills'];

export default function History() {
  const router = useRouter();
  const [filter, setFilter] = useState('All');
  const rows = TRANSACTIONS.filter((t) => filter === 'All' || t.kind === filter);

  return (
    <Screen title="Transactions" tabs>
      <Reveal style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 20, paddingVertical: 14 }}>
        {FILTERS.map((f) => (
          <Chip key={f} label={f} selected={f === filter} onPress={() => setFilter(f)} />
        ))}
      </Reveal>
      <View className="px-5">
        {rows.map((t, i) => (
          <Reveal key={t.id} index={i + 1} from="right" style={{ marginBottom: 8 }}>
            <PressableScale
              onPress={() => router.push({ pathname: '/receipt', params: { service: t.title, phone: t.sub.split(' · ')[0], amount: t.amount.replace(/[^0-9.]/g, ''), status: t.status } })}
              accessibilityRole="button"
              className="min-h-16 flex-row items-center gap-3 rounded-2xl bg-white px-3.5 py-3"
            >
              <View className="h-11 w-11 items-center justify-center rounded-full bg-brand-soft">
                <Icon name={t.icon} size={20} color="#8EAF00" />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-ink">{t.title}</Text>
                <Text className="mt-0.5 text-xs text-muted">{t.sub}</Text>
              </View>
              <View>
                <Text className="text-right text-sm font-bold text-ink">{t.amount}</Text>
                <View className="mt-1"><StatusBadge status={t.status} /></View>
              </View>
            </PressableScale>
          </Reveal>
        ))}
      </View>
    </Screen>
  );
}
