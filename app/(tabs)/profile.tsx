import { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Icon, type IconName } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { forgetAccount } from '@/lib/biometrics';

function Row({ icon, label, right, last, danger, onPress }: { icon: IconName; label: string; right?: React.ReactNode; last?: boolean; danger?: boolean; onPress?: () => void }) {
  return (
    <PressableScale onPress={onPress} accessibilityRole="button" className={`h-[52px] flex-row items-center gap-3 px-4 ${last ? '' : 'border-b border-line'}`}>
      <Icon name={icon} size={20} color={danger ? '#B42318' : '#1F4FD8'} />
      <Text className={`flex-1 text-[15px] font-medium ${danger ? 'text-danger' : 'text-ink'}`}>{label}</Text>
      {right ?? <Icon name="chevron-right" size={18} color="#4A5468" />}
    </PressableScale>
  );
}

const Group = ({ children }: { children: React.ReactNode }) => <View className="mx-5 mb-4 overflow-hidden rounded-2xl bg-white">{children}</View>;

export default function Profile() {
  const router = useRouter();
  const [bio, setBio] = useState(true);
  const [notif, setNotif] = useState(true);
  const toggle = (v: boolean, set: (b: boolean) => void, label: string) => (
    <Switch value={v} onValueChange={set} accessibilityLabel={label} trackColor={{ true: '#1F4FD8', false: '#D3DAEA' }} thumbColor="#FFFFFF" />
  );

  const logout = async () => {
    await forgetAccount();
    router.replace('/(auth)/login');
  };

  return (
    <Screen title="Profile" tabs>
      <Reveal from="scale" style={{ margin: 20 }}>
        <View className="flex-row items-center gap-3.5 rounded-3xl bg-brand p-4">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-white/20">
            <Text className="text-xl font-bold text-white">[A]</Text>
          </View>
          <View>
            <Text className="text-[17px] font-bold text-white">[First name] [Last name]</Text>
            <Text className="mt-0.5 text-[13px] text-white/90">08012345678</Text>
          </View>
        </View>
      </Reveal>
      <Reveal index={1}>
        <Group>
          <Row icon="user" label="Personal details" onPress={() => router.push('/account/personal')} />
          <Row icon="shield" label="Identity verification" onPress={() => router.push('/account/kyc')} right={<View className="rounded-lg bg-warn-soft px-2 py-0.5"><Text className="text-[11px] font-semibold text-warn">Not verified</Text></View>} />
          <Row icon="lock" label="Transaction PIN" onPress={() => router.push('/account/pin')} />
          <Row icon="key" label="Change password" last onPress={() => router.push('/account/password')} />
        </Group>
      </Reveal>
      <Reveal index={2}>
        <Group>
          <Row icon="shield" label="Biometric login" right={toggle(bio, setBio, 'Biometric login')} />
          <Row icon="bell" label="Notifications" right={toggle(notif, setNotif, 'Notifications')} last />
        </Group>
      </Reveal>
      <Reveal index={3}>
        <Group>
          <Row icon="help-circle" label="Help and support" onPress={() => router.push('/support')} />
          <Row icon="log-out" label="Log out" danger last onPress={logout} right={<View />} />
        </Group>
      </Reveal>
    </Screen>
  );
}
