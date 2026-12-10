import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { naira } from '@/lib/data';

// SAMPLE bank list for the prototype. Replace with your catalog from the backend.
const BANKS = ['Access Bank', 'GTBank', 'First Bank', 'UBA', 'Zenith Bank', 'Opay', 'Kuda', 'Moniepoint'];
const BALANCE = 10000;
const FEE = 10;

export default function Send() {
  const router = useRouter();
  const [bank, setBank] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [acct, setAcct] = useState('');
  const [amount, setAmount] = useState('');
  const value = Number(amount.replace(/\D/g, '')) || 0;
  const total = value + (value > 0 ? FEE : 0);
  const valid = !!bank && acct.replace(/\D/g, '').length === 10 && value > 0 && total <= BALANCE;

  return (
    <Screen
      title="Send money"
      back
      footer={
        <Button
          label={value > 0 ? `Send ${naira(value)}` : 'Send'}
          disabled={!valid}
          onPress={() => router.push({ pathname: '/review', params: { service: `${bank} transfer`, phone: acct, amount: String(value), fee: String(FEE), status: 'success' } })}
        />
      }
    >
      <View className="px-5">
        <Reveal>
          <Text className="mb-2 mt-5 text-[13px] font-semibold text-muted">Recipient bank</Text>
          <PressableScale onPress={() => setOpen((o) => !o)} accessibilityRole="button" accessibilityLabel="Select bank" className="h-[52px] flex-row items-center gap-3 rounded-[14px] border-[1.5px] border-line bg-white px-4">
            <Icon name="credit-card" size={20} />
            <Text className={`flex-1 text-base ${bank ? 'text-ink' : 'text-[#9A9A9A]'}`}>{bank ?? 'Select a bank'}</Text>
            <Icon name={open ? 'chevron-up' : 'chevron-down'} size={18} color="#777777" />
          </PressableScale>
          {open ? (
            <View className="mt-2 overflow-hidden rounded-[14px] border-[1.5px] border-line bg-white">
              {BANKS.map((b, i) => (
                <PressableScale key={b} onPress={() => { setBank(b); setOpen(false); }} accessibilityRole="button" accessibilityLabel={b} className={`h-[52px] flex-row items-center gap-3 px-4 ${i === BANKS.length - 1 ? '' : 'border-b border-line'}`}>
                  <View className="h-8 w-8 items-center justify-center rounded-full bg-brand-soft"><Icon name="credit-card" size={15} color="#8EAF00" /></View>
                  <Text className="flex-1 text-[15px] font-medium text-ink">{b}</Text>
                  {bank === b ? <Icon name="check" size={18} color="#8EAF00" /> : null}
                </PressableScale>
              ))}
            </View>
          ) : null}
        </Reveal>
        <Reveal index={1}>
          <Field label="Account number" value={acct} onChangeText={(t) => setAcct(t.replace(/\D/g, '').slice(0, 10))} keyboardType="number-pad" placeholder="0123456789" />
        </Reveal>
        <Reveal index={2}>
          <Field label="Amount" value={amount} onChangeText={(t) => setAmount(t.replace(/\D/g, ''))} keyboardType="number-pad" placeholder="0.00" />
        </Reveal>
        <Reveal index={3} style={{ marginTop: 24 }}>
          <View className="gap-2.5 rounded-3xl bg-white p-4">
            <View className="flex-row justify-between"><Text className="text-sm text-muted">Wallet balance</Text><Text className="text-sm text-muted">{naira(BALANCE)}</Text></View>
            <View className="flex-row justify-between"><Text className="text-sm text-muted">Transfer fee</Text><Text className="text-sm text-muted">{naira(FEE)}</Text></View>
            <View className="flex-row justify-between border-t border-line pt-2.5"><Text className="text-sm font-bold text-ink">Total</Text><Text className="text-sm font-bold text-ink">{naira(value > 0 ? total : 0)}</Text></View>
          </View>
        </Reveal>
      </View>
    </Screen>
  );
}
