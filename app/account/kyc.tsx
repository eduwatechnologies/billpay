import { useState } from 'react';
import { Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Field } from '@/components/Field';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';

const METHODS = ['NIN', 'BVN'];

export default function Kyc() {
  const [method, setMethod] = useState('NIN');
  const [id, setId] = useState('');
  const [done, setDone] = useState(false);
  const valid = id.replace(/\D/g, '').length >= 10;

  return (
    <Screen
      title="Identity verification"
      back
      footer={done ? undefined : <Button label="Verify" disabled={!valid} onPress={() => setDone(true)} />}
    >
      <View className="px-5 pt-4">
        <Reveal from="scale">
          <View className={`flex-row items-center gap-3 rounded-3xl p-4 ${done ? 'bg-success-soft' : 'bg-warn-soft'}`}>
            <View className="h-11 w-11 items-center justify-center rounded-full bg-white">
              <Icon name={done ? 'shield' : 'alert-circle'} size={20} color={done ? '#84A900' : '#8A5A00'} />
            </View>
            <View className="flex-1">
              <Text className={`text-[15px] font-bold ${done ? 'text-success' : 'text-warn'}`}>{done ? 'Tier 2 verified' : 'Not verified'}</Text>
              <Text className={`mt-0.5 text-xs ${done ? 'text-success' : 'text-warn'}`}>{done ? 'You now have higher transaction limits.' : 'Verify your NIN or BVN to raise your limits.'}</Text>
            </View>
          </View>
        </Reveal>
        {!done ? (
          <>
            <Reveal index={1}>
              <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Verification method</Text>
              <View className="flex-row gap-2">
                {METHODS.map((m) => <Chip key={m} label={m} selected={m === method} onPress={() => setMethod(m)} />)}
              </View>
            </Reveal>
            <Reveal index={2}>
              <Field label={`${method} number`} value={id} onChangeText={(t) => setId(t.replace(/\D/g, '').slice(0, 11))} keyboardType="number-pad" placeholder="Enter your number" />
            </Reveal>
            <Reveal index={3}>
              <Text className="mt-3 text-[13px] leading-5 text-muted">Your number is checked with our verification partner and never shown in full.</Text>
            </Reveal>
          </>
        ) : null}
      </View>
    </Screen>
  );
}
