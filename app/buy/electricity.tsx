import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Field } from '@/components/Field';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { naira } from '@/lib/data';

export default function Electricity() {
  const router = useRouter();
  const [type, setType] = useState('Prepaid');
  const [meter, setMeter] = useState('');
  const [amount, setAmount] = useState('2000');
  const n = Number(amount.replace(/\D/g, '')) || 0;
  const valid = meter.length >= 10 && n > 0;

  return (
    <Screen
      title="Electricity"
      back
      footer={
        <Button
          label={`Pay ${naira(n)}`}
          disabled={!valid}
          onPress={() => router.push({ pathname: '/review', params: { service: `Electricity (${type})`, phone: meter, amount: String(n), status: 'pending' } })}
        />
      }
    >
      <View className="px-5">
        <Reveal>
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Provider</Text>
          <PressableScale accessibilityRole="button" className="h-[52px] flex-row items-center justify-between rounded-xl border-[1.5px] border-[#D3DAEA] bg-white px-4">
            <Text className="text-base text-ink">[DISCO NAME]</Text>
            <Icon name="chevron-right" size={18} color="#4A5468" />
          </PressableScale>
        </Reveal>
        <Reveal index={1}>
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Meter type</Text>
          <View className="flex-row gap-2">
            {['Prepaid', 'Postpaid'].map((t) => <Chip key={t} label={t} selected={t === type} onPress={() => setType(t)} />)}
          </View>
        </Reveal>
        <Reveal index={2}><Field label="Meter number" value={meter} onChangeText={setMeter} keyboardType="number-pad" placeholder="00000000000" /></Reveal>
        <Reveal index={3}><Field label="Amount" value={amount} onChangeText={setAmount} keyboardType="number-pad" /></Reveal>
        <Reveal index={4} style={{ marginTop: 24 }}>
          <View className="gap-2.5 rounded-2xl bg-white p-4">
            <View className="flex-row justify-between"><Text className="text-sm text-ink">Amount</Text><Text className="text-sm text-ink">{naira(n)}</Text></View>
            <View className="flex-row justify-between"><Text className="text-sm text-muted">Service fee</Text><Text className="text-sm text-muted">₦[FEE]</Text></View>
          </View>
        </Reveal>
      </View>
    </Screen>
  );
}
