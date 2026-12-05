import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AdCarousel } from '@/components/AdCarousel';
import { CountUp } from '@/components/CountUp';
import { Icon, type IconName } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { ServiceTile } from '@/components/ServiceTile';
import { UpdateModal } from '@/components/UpdateModal';
import { APP_UPDATE, SERVICES } from '@/lib/data';
import { lastSeenUpdate, markUpdateSeen } from '@/lib/updates';

const ACCOUNT = '0123456789';

function RoundButton({ icon, label, dot, onPress }: { icon: IconName; label: string; dot?: boolean; onPress?: () => void }) {
  return (
    <PressableScale onPress={onPress} accessibilityLabel={label} accessibilityRole="button" className="h-11 w-11 items-center justify-center rounded-full bg-white/20">
      <Icon name={icon} size={22} color="#FFFFFF" />
      {dot ? <View className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full border-2 border-brand bg-[#FF5A4F]" /> : null}
    </PressableScale>
  );
}

function HeaderAction({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  return (
    <PressableScale onPress={onPress} accessibilityRole="button" accessibilityLabel={label} className="items-center gap-1.5">
      <View className="h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
        <Icon name={icon} size={22} color="#FFFFFF" />
      </View>
      <Text className="text-xs font-semibold text-white">{label}</Text>
    </PressableScale>
  );
}

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [copied, setCopied] = useState(false);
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

  const copy = async () => {
    await Clipboard.setStringAsync(ACCOUNT);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Screen tabs>
      <View className="rounded-b-[28px] bg-brand px-5 pb-6" style={{ paddingTop: insets.top + 12 }}>
        <Reveal>
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="h-11 w-11 items-center justify-center rounded-full bg-white/20">
                <Text className="font-bold text-white">[A]</Text>
              </View>
              <View>
                <Text className="text-xs text-white/85">Welcome back</Text>
                <Text className="text-base font-semibold text-white">Hi, [First name]</Text>
              </View>
            </View>
            <View className="flex-row gap-2">
              <RoundButton icon="help-circle" label="Support" onPress={() => router.push('/support')} />
              <RoundButton icon="bell" label="Notifications" dot onPress={() => router.push('/notifications')} />
            </View>
          </View>
        </Reveal>

        <Reveal index={1} style={{ marginTop: 20 }}>
          <View className="flex-row items-end justify-between">
            <View>
              <Text className="text-[13px] text-white/90">Wallet balance</Text>
              <CountUp value={10000} />
            </View>
            <PressableScale onPress={() => router.push('/(tabs)/rewards')} accessibilityRole="button" className="h-11 flex-row items-center gap-1.5 rounded-full bg-white/20 px-3.5">
              <Icon name="gift" size={16} color="#FFFFFF" />
              <Text className="text-[13px] font-semibold text-white">Refer a friend</Text>
            </PressableScale>
          </View>
        </Reveal>

        <Reveal index={2} style={{ marginTop: 18 }}>
          <View className="flex-row justify-between px-1">
            <HeaderAction icon="plus" label="Add funds" onPress={() => router.push('/fund')} />
            <HeaderAction icon="send" label="Send" onPress={() => router.push('/send')} />
            <HeaderAction icon="clock" label="History" onPress={() => router.push('/(tabs)/history')} />
            <HeaderAction icon="dollar-sign" label="Earn" onPress={() => router.push('/(tabs)/rewards')} />
          </View>
        </Reveal>
      </View>

      <Reveal index={3} style={{ marginHorizontal: 20, marginTop: 16 }}>
        <View className="flex-row items-center justify-between rounded-2xl bg-white px-4 py-3.5">
          <View>
            <Text className="text-xs text-muted">[BANK NAME]</Text>
            <Text className="mt-0.5 text-lg font-bold tracking-widest text-ink">{ACCOUNT}</Text>
          </View>
          <PressableScale onPress={copy} accessibilityRole="button" accessibilityLabel="Copy account number" className="h-11 flex-row items-center gap-1.5 rounded-xl bg-brand px-4">
            <Icon name={copied ? 'check' : 'copy'} size={16} color="#FFFFFF" />
            <Text className="font-semibold text-white">{copied ? 'Copied' : 'Copy'}</Text>
          </PressableScale>
        </View>
      </Reveal>

      <Reveal index={4} style={{ paddingHorizontal: 20, paddingTop: 20 }}>
        <Text className="mb-3.5 text-base font-bold text-ink">Quick actions</Text>
        <View className="flex-row flex-wrap gap-y-4">
          {SERVICES.map((s) => (
            <View key={s.label} style={{ width: '25%' }}>
              <ServiceTile icon={s.icon} label={s.label} onPress={() => s.href && router.push(s.href as never)} />
            </View>
          ))}
        </View>
      </Reveal>

      <Reveal index={5} style={{ marginTop: 20 }}>
        <AdCarousel />
      </Reveal>

      <UpdateModal update={APP_UPDATE} visible={updateVisible} onClose={dismissUpdate} />
    </Screen>
  );
}
