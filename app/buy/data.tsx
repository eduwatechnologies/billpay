import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { NetworkPicker } from '@/components/NetworkPicker';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { DATA_PLANS, naira } from '@/lib/data';

export default function Data() {
  const router = useRouter();
  const [net, setNet] = useState<string>('MTN');
  const [phone, setPhone] = useState('');
  const [planId, setPlanId] = useState(DATA_PLANS[1].id);
  const plan = DATA_PLANS.find((p) => p.id === planId) ?? DATA_PLANS[0];
  const valid = phone.replace(/\D/g, '').length >= 11;

  return (
    <Screen
      title="Buy data"
      back
      footer={
        <Button
          label={`Pay ${naira(plan.price)}`}
          disabled={!valid}
          onPress={() => router.push({ pathname: '/review', params: { service: `${net} data ${plan.size}`, phone, amount: String(plan.price), status: 'success' } })}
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
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Choose a plan</Text>
          <View className="flex-row flex-wrap gap-2.5">
            {DATA_PLANS.map((p) => {
              const on = p.id === planId;
              return (
                <View key={p.id} style={{ width: '48.5%' }}>
                  <PressableScale onPress={() => setPlanId(p.id)} accessibilityRole="button" className={`min-h-[76px] rounded-2xl border-[1.5px] p-3 ${on ? 'border-brand bg-brand-soft' : 'border-[#D3DAEA] bg-white'}`}>
                    <Text className="text-base font-bold text-ink">{p.size}</Text>
                    <Text className="mt-0.5 text-xs text-muted">{p.validity}</Text>
                    <Text className="mt-1.5 text-sm font-semibold text-ink">{naira(p.price)}</Text>
                  </PressableScale>
                </View>
              );
            })}
          </View>
        </Reveal>
      </View>
    </Screen>
  );
}
