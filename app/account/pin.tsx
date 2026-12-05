import { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';

const digits = (v: string) => v.replace(/\D/g, '').slice(0, 4);

export default function TransactionPin() {
  const router = useRouter();
  const [current, setCurrent] = useState('');
  const [pin, setPin] = useState('');
  const [confirm, setConfirm] = useState('');
  const valid = current.length === 4 && pin.length === 4 && pin === confirm;

  return (
    <Screen title="Transaction PIN" back footer={<Button label="Save PIN" disabled={!valid} onPress={() => router.back()} />}>
      <View className="px-6 pb-4 pt-2">
        <Reveal>
          <Field label="Current PIN" value={current} onChangeText={(t) => setCurrent(digits(t))} secureTextEntry keyboardType="number-pad" maxLength={4} placeholder="••••" />
        </Reveal>
        <Reveal index={1}>
          <Field label="New PIN" value={pin} onChangeText={(t) => setPin(digits(t))} secureTextEntry keyboardType="number-pad" maxLength={4} placeholder="••••" />
        </Reveal>
        <Reveal index={2}>
          <Field label="Confirm new PIN" value={confirm} onChangeText={(t) => setConfirm(digits(t))} secureTextEntry keyboardType="number-pad" maxLength={4} placeholder="••••" />
        </Reveal>
      </View>
    </Screen>
  );
}
