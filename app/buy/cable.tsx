import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Field } from '@/components/Field';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { naira } from '@/lib/data';

const PROVIDERS = ['DStv', 'GOtv', 'StarTimes'];
// SAMPLE bouquets for the prototype. Replace with your catalog from the backend.
const BOUQUETS = [
  { id: 'starter', name: 'Starter', validity: '1 month', price: 4400 },
  { id: 'standard', name: 'Standard', validity: '1 month', price: 6000 },
  { id: 'premium', name: 'Premium', validity: '1 month', price: 12500 },
];

export default function Cable() {
  const router = useRouter();
  const [provider, setProvider] = useState(PROVIDERS[0]);
  const [smartcard, setSmartcard] = useState('');
  const [bouquetId, setBouquetId] = useState(BOUQUETS[0].id);
  const bouquet = BOUQUETS.find((b) => b.id === bouquetId) ?? BOUQUETS[0];
  const valid = smartcard.replace(/\D/g, '').length >= 10;

  return (
    <Screen
      title="Cable TV"
      back
      footer={
        <Button
          label={`Pay ${naira(bouquet.price)}`}
          disabled={!valid}
          onPress={() => router.push({ pathname: '/review', params: { service: `${provider} ${bouquet.name}`, phone: smartcard, amount: String(bouquet.price), status: 'success' } })}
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
          <Field label="Smartcard / IUC number" value={smartcard} onChangeText={(t) => setSmartcard(t.replace(/\D/g, ''))} keyboardType="number-pad" placeholder="0000000000" />
        </Reveal>
        <Reveal index={2}>
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Choose a bouquet</Text>
          <View className="gap-2.5">
            {BOUQUETS.map((b) => {
              const on = b.id === bouquetId;
              return (
                <PressableScale key={b.id} onPress={() => setBouquetId(b.id)} accessibilityRole="button" accessibilityLabel={b.name} className={`flex-row items-center gap-3 rounded-2xl border-[1.5px] p-3.5 ${on ? 'border-brand bg-brand-soft' : 'border-[#D3DAEA] bg-white'}`}>
                  <View className="flex-1">
                    <Text className="text-[15px] font-bold text-ink">{b.name}</Text>
                    <Text className="mt-0.5 text-xs text-muted">{b.validity}</Text>
                  </View>
                  <Text className="text-sm font-semibold text-ink">{naira(b.price)}</Text>
                </PressableScale>
              );
            })}
          </View>
        </Reveal>
        <Reveal index={3} style={{ marginTop: 24 }}>
          <View className="gap-2.5 rounded-2xl bg-white p-4">
            <View className="flex-row justify-between"><Text className="text-sm text-ink">Bouquet</Text><Text className="text-sm text-ink">{bouquet.name}</Text></View>
            <View className="flex-row justify-between border-t border-line pt-2.5"><Text className="text-sm font-bold text-ink">Total</Text><Text className="text-sm font-bold text-ink">{naira(bouquet.price)}</Text></View>
          </View>
        </Reveal>
      </View>
    </Screen>
  );
}
