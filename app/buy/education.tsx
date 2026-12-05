import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Field } from '@/components/Field';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { naira } from '@/lib/data';

// SAMPLE exam prices for the prototype. Replace with your catalog from the backend.
const EXAMS = [
  { id: 'waec', name: 'WAEC', price: 3500 },
  { id: 'neco', name: 'NECO', price: 1200 },
  { id: 'jamb', name: 'JAMB', price: 7700 },
  { id: 'nabteb', name: 'NABTEB', price: 1200 },
];

export default function Education() {
  const router = useRouter();
  const [examId, setExamId] = useState(EXAMS[0].id);
  const [qty, setQty] = useState('1');
  const exam = EXAMS.find((e) => e.id === examId) ?? EXAMS[0];
  const quantity = Math.max(1, Math.min(10, Number(qty.replace(/\D/g, '')) || 1));
  const total = exam.price * quantity;
  const valid = quantity > 0;

  return (
    <Screen
      title="Education"
      back
      footer={
        <Button
          label={`Pay ${naira(total)}`}
          disabled={!valid}
          onPress={() => router.push({ pathname: '/review', params: { service: `${exam.name} pin x${quantity}`, phone: `${quantity} pin${quantity > 1 ? 's' : ''}`, amount: String(total), status: 'success' } })}
        />
      }
    >
      <View className="px-5">
        <Reveal>
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Exam type</Text>
          <View className="flex-row flex-wrap gap-2">
            {EXAMS.map((e) => <Chip key={e.id} label={e.name} selected={e.id === examId} onPress={() => setExamId(e.id)} />)}
          </View>
        </Reveal>
        <Reveal index={1}>
          <Field label="Quantity" value={qty} onChangeText={(t) => setQty(t.replace(/\D/g, '').slice(0, 2))} keyboardType="number-pad" placeholder="1" />
        </Reveal>
        <Reveal index={2} style={{ marginTop: 24 }}>
          <View className="gap-2.5 rounded-2xl bg-white p-4">
            <View className="flex-row justify-between"><Text className="text-sm text-muted">Unit price</Text><Text className="text-sm text-muted">{naira(exam.price)}</Text></View>
            <View className="flex-row justify-between"><Text className="text-sm text-ink">Quantity</Text><Text className="text-sm text-ink">{quantity}</Text></View>
            <View className="flex-row justify-between border-t border-line pt-2.5"><Text className="text-sm font-bold text-ink">Total</Text><Text className="text-sm font-bold text-ink">{naira(total)}</Text></View>
          </View>
        </Reveal>
      </View>
    </Screen>
  );
}
