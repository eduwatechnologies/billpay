import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Field } from '@/components/Field';
import { NetworkPicker } from '@/components/NetworkPicker';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { naira } from '@/lib/data';

const AMOUNTS = [100, 200, 500, 1000];
const BALANCE = 10000;

export default function Airtime() {
  const router = useRouter();
  const [net, setNet] = useState<string>('MTN');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState(500);
  const valid = phone.replace(/\D/g, '').length >= 11 && amount > 0 && amount <= BALANCE;

  return (
    <Screen
      title="Buy airtime"
      back
      footer={
        <Button
          label={`Pay ${naira(amount)}`}
          disabled={!valid}
          onPress={() => router.push({ pathname: '/review', params: { service: `${net} airtime`, phone, amount: String(amount), status: 'success' } })}
        />
      }
    >
      <View className="px-5">
        <Reveal>
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Network</Text>
          <NetworkPicker value={net} onChange={setNet} />
        </Reveal>
        <Reveal index={1}><Field label="Phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="08012345678" maxLength={11} /></Reveal>
        <Reveal index={2}>
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Amount</Text>
          <View className="flex-row flex-wrap gap-2">
            {AMOUNTS.map((a) => <Chip key={a} label={`₦${a.toLocaleString()}`} selected={a === amount} onPress={() => setAmount(a)} />)}
          </View>
        </Reveal>
        <Reveal index={3} style={{ marginTop: 24 }}>
          <View className="gap-2.5 rounded-2xl bg-white p-4">
            <View className="flex-row justify-between"><Text className="text-sm text-muted">Wallet balance</Text><Text className="text-sm text-muted">{naira(BALANCE)}</Text></View>
            <View className="flex-row justify-between"><Text className="text-sm text-ink">Amount</Text><Text className="text-sm text-ink">{naira(amount)}</Text></View>
            <View className="flex-row justify-between border-t border-line pt-2.5"><Text className="text-sm font-bold text-ink">Total</Text><Text className="text-sm font-bold text-ink">{naira(amount)}</Text></View>
          </View>
        </Reveal>
      </View>
    </Screen>
  );
}
