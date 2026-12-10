import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AdCarousel } from '@/components/AdCarousel';
import { CountUp } from '@/components/CountUp';
import { Icon, type IconName } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { StatusBadge } from '@/components/StatusBadge';
import { UpdateModal } from '@/components/UpdateModal';
import { APP_UPDATE, TRANSACTIONS, naira } from '@/lib/data';
import { lastSeenUpdate, markUpdateSeen } from '@/lib/updates';

const BALANCE = 10000;

const QUICK: { icon: IconName; label: string; href: string }[] = [
  { icon: 'smartphone', label: 'Airtime', href: '/buy/airtime' },
  { icon: 'wifi', label: 'Data', href: '/buy/data' },
  { icon: 'zap', label: 'Electricity', href: '/buy/electricity' },
  { icon: 'tv', label: 'Cable TV', href: '/buy/cable' },
  { icon: 'send', label: 'Transfer', href: '/send' },
  { icon: 'grid', label: 'More', href: '/services' },
];

const amountOf = (s: string) => Number(s.replace(/[^0-9.]/g, ''));
const income = TRANSACTIONS.filter((t) => t.amount.startsWith('+')).reduce((sum, t) => sum + amountOf(t.amount), 0);
const expense = TRANSACTIONS.filter((t) => t.amount.startsWith('-')).reduce((sum, t) => sum + amountOf(t.amount), 0);
const RECENT = TRANSACTIONS.slice(0, 4);

function QuickAction({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  return (
    <PressableScale onPress={onPress} accessibilityRole="button" accessibilityLabel={label} wrapperClassName="flex-1" className="items-center gap-2 rounded-2xl bg-white py-3.5">
      <View className="h-11 w-11 items-center justify-center rounded-xl bg-brand-soft">
        <Icon name={icon} size={20} color="#8EAF00" />
      </View>
      <Text className="text-[11.5px] font-semibold text-ink" numberOfLines={1}>{label}</Text>
    </PressableScale>
  );
}

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [hidden, setHidden] = useState(false);
  const [updateVisible, setUpdateVisible] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const seen = await lastSeenUpdate();
      if (active && seen !== APP_UPDATE.id) setUpdateVisible(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  const dismissUpdate = () => {
    setUpdateVisible(false);
    void markUpdateSeen(APP_UPDATE.id);
  };

  return (
    <Screen tabs>
      {/* Header */}
      <View className="px-5" style={{ paddingTop: insets.top + 10 }}>
        <Reveal>
          <View className="flex-row items-center justify-between">
            <PressableScale onPress={() => router.navigate('/(tabs)/profile')} accessibilityRole="button" accessibilityLabel="Profile" className="flex-row items-center gap-3">
              <View className="h-11 w-11 items-center justify-center rounded-full bg-ink">
                <Text className="font-bold text-brand">A</Text>
              </View>
              <View>
                <Text className="text-xs text-muted">Welcome back</Text>
                <Text className="text-[15px] font-bold text-ink">Hi, [First name]</Text>
              </View>
            </PressableScale>
            <PressableScale onPress={() => router.push('/notifications')} accessibilityRole="button" accessibilityLabel="Notifications" className="h-11 w-11 items-center justify-center rounded-full bg-white">
              <Icon name="bell" size={20} color="#111111" />
              <View className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-danger" />
            </PressableScale>
          </View>
        </Reveal>
      </View>

      {/* Wallet balance */}
      <Reveal index={1} style={{ marginHorizontal: 20, marginTop: 18 }}>
        <View className="overflow-hidden rounded-3xl bg-ink p-5">
          <View className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-brand/15" />
          <View className="flex-row items-center justify-between">
            <Text className="text-[13px] text-white/60">Available balance</Text>
            <PressableScale onPress={() => setHidden((h) => !h)} accessibilityRole="button" accessibilityLabel="Toggle balance" className="h-9 w-9 items-center justify-center rounded-full bg-white/10">
              <Icon name={hidden ? 'eye-off' : 'eye'} size={17} color="#FFFFFF" />
            </PressableScale>
          </View>
          <View className="mt-2">
            {hidden ? <Text className="text-[34px] font-bold tracking-widest text-white">₦••••••</Text> : <CountUp value={BALANCE} />}
          </View>
          <View className="mt-5 flex-row gap-3">
            <PressableScale onPress={() => router.push('/fund')} accessibilityRole="button" accessibilityLabel="Add money" wrapperClassName="flex-1" className="h-12 flex-row items-center justify-center gap-2 rounded-2xl bg-brand">
              <Icon name="plus" size={18} color="#111111" />
              <Text className="font-bold text-ink">Add money</Text>
            </PressableScale>
            <PressableScale onPress={() => router.push('/send')} accessibilityRole="button" accessibilityLabel="Withdraw" wrapperClassName="flex-1" className="h-12 flex-row items-center justify-center gap-2 rounded-2xl bg-white/10">
              <Icon name="arrow-down-left" size={18} color="#FFFFFF" />
              <Text className="font-bold text-white">Withdraw</Text>
            </PressableScale>
          </View>
        </View>
      </Reveal>

      {/* Quick actions */}
      <Reveal index={2} style={{ marginTop: 24, paddingHorizontal: 20 }}>
        <View className="mb-3 flex-row items-center justify-between">
          <Text className="text-base font-bold text-ink">Quick actions</Text>
          <PressableScale onPress={() => router.push('/services')} accessibilityRole="button" className="h-8 justify-center">
            <Text className="text-[13px] font-semibold text-brand-dark">See all</Text>
          </PressableScale>
        </View>
        <View className="gap-3">
          <View className="flex-row gap-3">
            {QUICK.slice(0, 3).map((q) => (
              <QuickAction key={q.label} icon={q.icon} label={q.label} onPress={() => router.push(q.href as never)} />
            ))}
          </View>
          <View className="flex-row gap-3">
            {QUICK.slice(3, 6).map((q) => (
              <QuickAction key={q.label} icon={q.icon} label={q.label} onPress={() => router.push(q.href as never)} />
            ))}
          </View>
        </View>
      </Reveal>

      {/* Promotions */}
      <Reveal index={3} style={{ marginTop: 24 }}>
        <AdCarousel />
      </Reveal>

      {/* Transaction summary */}
      {/* <Reveal index={4} style={{ marginTop: 24, paddingHorizontal: 20 }}>
        <Text className="mb-3 text-base font-bold text-ink">Transaction summary</Text>
        <View className="flex-row gap-3">
          <View className="flex-1 rounded-3xl bg-white p-4">
            <View className="h-9 w-9 items-center justify-center rounded-xl bg-brand-soft">
              <Icon name="trending-up" size={18} color="#8EAF00" />
            </View>
            <Text className="mt-3 text-xs text-muted">Money in</Text>
            <Text className="mt-0.5 text-[17px] font-bold text-ink">{naira(income)}</Text>
          </View>
          <View className="flex-1 rounded-3xl bg-white p-4">
            <View className="h-9 w-9 items-center justify-center rounded-xl bg-danger-soft">
              <Icon name="trending-down" size={18} color="#DC4545" />
            </View>
            <Text className="mt-3 text-xs text-muted">Money out</Text>
            <Text className="mt-0.5 text-[17px] font-bold text-ink">{naira(expense)}</Text>
          </View>
        </View>
      </Reveal> */}

      {/* Recent transactions */}
      <Reveal index={5} style={{ marginTop: 24, paddingHorizontal: 20 }}>
        <View className="mb-3 flex-row items-center justify-between">
          <Text className="text-base font-bold text-ink">Recent transactions</Text>
          <PressableScale onPress={() => router.navigate('/(tabs)/history')} accessibilityRole="button" className="h-8 justify-center">
            <Text className="text-[13px] font-semibold text-brand-dark">View all</Text>
          </PressableScale>
        </View>
        <View className="overflow-hidden rounded-3xl bg-white">
          {RECENT.map((t, i) => (
            <PressableScale
              key={t.id}
              onPress={() => router.push({ pathname: '/receipt', params: { service: t.title, phone: t.sub.split(' · ')[0], amount: String(amountOf(t.amount)), status: t.status } })}
              accessibilityRole="button"
              accessibilityLabel={t.title}
              className={`flex-row items-center gap-3 px-4 py-3.5 ${i === RECENT.length - 1 ? '' : 'border-b border-line'}`}
            >
              <View className="h-11 w-11 items-center justify-center rounded-full bg-brand-soft">
                <Icon name={t.icon} size={19} color="#8EAF00" />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-ink" numberOfLines={1}>{t.title}</Text>
                <Text className="mt-0.5 text-xs text-muted" numberOfLines={1}>{t.sub}</Text>
              </View>
              <View className="items-end">
                <Text className={`text-sm font-bold ${t.amount.startsWith('+') ? 'text-success' : 'text-ink'}`}>{t.amount}</Text>
                <View className="mt-1">
                  <StatusBadge status={t.status} />
                </View>
              </View>
            </PressableScale>
          ))}
        </View>
      </Reveal>

      <UpdateModal update={APP_UPDATE} visible={updateVisible} onClose={dismissUpdate} />
    </Screen>
  );
}
