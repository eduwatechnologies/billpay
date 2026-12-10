import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Field } from '@/components/Field';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { naira } from '@/lib/data';

const PROVIDERS = ['Bet9ja', 'SportyBet', '1xBet', 'BetKing'];
const AMOUNTS = [500, 1000, 2000, 5000];
const BALANCE = 10000;

export default function Betting() {
  const router = useRouter();
  const [provider, setProvider] = useState(PROVIDERS[0]);
  const [userId, setUserId] = useState('');
  const [amount, setAmount] = useState(1000);
  const valid = userId.trim().length >= 4 && amount > 0 && amount <= BALANCE;

  return (
    <Screen
      title="Betting"
      back
      footer={
        <Button
          label={`Pay ${naira(amount)}`}
          disabled={!valid}
          onPress={() => router.push({ pathname: '/review', params: { service: `${provider} wallet`, phone: userId, amount: String(amount), status: 'success' } })}
        />
      }
    >
      <View className="px-5">
        <Reveal>
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Provider</Text>
          <View className="flex-row flex-wrap gap-2">
            {PROVIDERS.map((p) => <Chip key={p} label={p} selected={p === provider} onPress={() => setProvider(p)} />)}
          </View>
        </Reveal>
        <Reveal index={1}>
          <Field label="Customer ID" value={userId} onChangeText={setUserId} autoCapitalize="none" placeholder="Your betting account ID" />
        </Reveal>
        <Reveal index={2}>
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Amount</Text>
          <View className="flex-row flex-wrap gap-2">
            {AMOUNTS.map((a) => <Chip key={a} label={`₦${a.toLocaleString()}`} selected={a === amount} onPress={() => setAmount(a)} />)}
          </View>
        </Reveal>
        <Reveal index={3} style={{ marginTop: 24 }}>
          <View className="gap-2.5 rounded-3xl bg-white p-4">
            <View className="flex-row justify-between"><Text className="text-sm text-muted">Wallet balance</Text><Text className="text-sm text-muted">{naira(BALANCE)}</Text></View>
            <View className="flex-row justify-between border-t border-line pt-2.5"><Text className="text-sm font-bold text-ink">Total</Text><Text className="text-sm font-bold text-ink">{naira(amount)}</Text></View>
          </View>
        </Reveal>
      </View>
    </Screen>
  );
}
