import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { SMS_RATE, naira } from '@/lib/data';

const box = 'rounded-xl border-[1.5px] border-[#D3DAEA] bg-white px-4 py-3 text-[15px] text-ink';

function Hint({ left, right }: { left: string; right: string }) {
  return (
    <View className="mt-1 flex-row justify-between">
      <Text className="text-xs text-muted">{left}</Text>
      <Text className="text-xs text-muted">{right}</Text>
    </View>
  );
}

export default function BulkSms() {
  const router = useRouter();
  const [sender, setSender] = useState('');
  const [to, setTo] = useState('');
  const [msg, setMsg] = useState('');

  const numbers = to.split(/[\s,;]+/).filter((n) => /^\d{11}$/.test(n));
  const pages = Math.max(1, Math.ceil(msg.length / 160));
  const total = numbers.length * pages * SMS_RATE;
  const valid = sender.length > 0 && numbers.length > 0 && msg.length > 0;

  return (
    <Screen
      title="Bulk SMS"
      back
      footer={
        <Button
          label="Send SMS"
          disabled={!valid}
          onPress={() => router.push({ pathname: '/review', params: { service: 'Bulk SMS', phone: `${numbers.length} recipients`, amount: String(total), status: 'success' } })}
        />
      }
    >
      <View className="px-5 pb-2">
        <Reveal>
          <Field label="Sender ID" value={sender} onChangeText={(t) => setSender(t.slice(0, 11))} placeholder="e.g. MYSHOP" autoCapitalize="characters" />
          <Hint left="Up to 11 characters" right={`${sender.length}/11`} />
        </Reveal>
        <Reveal index={1}>
          <Text className="mb-1.5 mt-4 text-[13px] font-semibold text-muted">Recipients</Text>
          <TextInput className={box} style={{ height: 88, textAlignVertical: 'top' }} multiline value={to} onChangeText={setTo} placeholder="08012345678, 08098765432" placeholderTextColor="#8A93A6" keyboardType="numbers-and-punctuation" accessibilityLabel="Recipients" />
          <Hint left="Separate numbers with commas or new lines" right={`${numbers.length} numbers`} />
          {/* Upload contacts needs expo-document-picker; add it when you build the real flow. */}
        </Reveal>
        <Reveal index={2}>
          <Text className="mb-1.5 mt-4 text-[13px] font-semibold text-muted">Message</Text>
          <TextInput className={box} style={{ height: 96, textAlignVertical: 'top' }} multiline value={msg} onChangeText={setMsg} placeholder="Type your message" placeholderTextColor="#8A93A6" accessibilityLabel="Message" />
          <Hint left="1 page = 160 characters" right={`${msg.length} chars · ${pages} page${pages > 1 ? 's' : ''}`} />
        </Reveal>
        <Reveal index={3} style={{ marginTop: 16 }}>
          <View className="gap-2 rounded-2xl bg-white p-4">
            <View className="flex-row justify-between"><Text className="text-sm text-muted">SMS pages</Text><Text className="text-sm text-muted">{pages}</Text></View>
            <View className="flex-row justify-between"><Text className="text-sm text-muted">Cost per SMS</Text><Text className="text-sm text-muted">{naira(SMS_RATE)}</Text></View>
            <View className="flex-row justify-between border-t border-line pt-2"><Text className="text-sm font-bold text-ink">Total</Text><Text className="text-sm font-bold text-ink">{naira(total)}</Text></View>
          </View>
        </Reveal>
      </View>
    </Screen>
  );
}
