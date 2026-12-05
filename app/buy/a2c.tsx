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

const AMOUNTS = [500, 1000, 2000, 5000];
// SAMPLE payout rate for the prototype. Replace with your rate from the backend.
const RATE = 0.8;

export default function A2C() {
  const router = useRouter();
  const [net, setNet] = useState('MTN');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState(1000);
  const payout = Math.round(amount * RATE);
  const valid = phone.replace(/\D/g, '').length >= 11 && amount > 0;

  return (
    <Screen
      title="Airtime to cash"
      back
      footer={
        <Button
          label="Submit request"
          disabled={!valid}
          onPress={() => router.push({ pathname: '/review', params: { service: `${net} airtime to cash`, phone, amount: String(amount), status: 'pending' } })}
        />
      }
    >
      <View className="px-5">
        <Reveal>
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Network</Text>
          <NetworkPicker value={net} onChange={setNet} />
        </Reveal>
        <Reveal index={1}>
          <Field label="Phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="08012345678" maxLength={11} />
        </Reveal>
        <Reveal index={2}>
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Airtime amount</Text>
          <View className="flex-row flex-wrap gap-2">
            {AMOUNTS.map((a) => <Chip key={a} label={`₦${a.toLocaleString()}`} selected={a === amount} onPress={() => setAmount(a)} />)}
          </View>
        </Reveal>
        <Reveal index={3} style={{ marginTop: 24 }}>
          <View className="gap-2.5 rounded-2xl bg-white p-4">
            <View className="flex-row justify-between"><Text className="text-sm text-muted">Airtime sent</Text><Text className="text-sm text-muted">{naira(amount)}</Text></View>
            <View className="flex-row justify-between"><Text className="text-sm text-muted">Payout rate</Text><Text className="text-sm text-muted">{Math.round(RATE * 100)}%</Text></View>
            <View className="flex-row justify-between border-t border-line pt-2.5"><Text className="text-sm font-bold text-ink">You receive</Text><Text className="text-sm font-bold text-ink">{naira(payout)}</Text></View>
          </View>
        </Reveal>
        <Reveal index={4}>
          <Text className="mx-1 mt-3.5 text-[13px] leading-5 text-muted">Send the airtime to the number above, then submit. Your payout is credited after review.</Text>
        </Reveal>
      </View>
    </Screen>
  );
}
