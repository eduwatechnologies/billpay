import { useState } from 'react';
import { Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { PinSheet } from '@/components/PinSheet';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { naira } from '@/lib/data';

function Line({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <View className="flex-row justify-between gap-4">
      <Text className="text-sm text-muted">{label}</Text>
      <Text className={`text-right text-sm text-ink ${bold ? 'font-bold' : 'font-semibold'}`}>{value}</Text>
    </View>
  );
}

export default function Review() {
  const router = useRouter();
  const p = useLocalSearchParams<{ service?: string; phone?: string; amount?: string; fee?: string; status?: string }>();
  const [sheet, setSheet] = useState(false);
  const amount = Number(p.amount ?? 0);
  const fee = Number(p.fee ?? 0);
  const total = amount + fee;
  const status = p.status ?? 'success';

  return (
    <>
      <Screen title="Confirm payment" back footer={<Button label={`Confirm and pay ${naira(total)}`} onPress={() => setSheet(true)} />}>
        <View className="px-5 pt-2">
          <View className="items-center py-5">
            <Reveal from="scale">
              <View className="h-16 w-16 items-center justify-center rounded-full bg-brand-soft">
                <Icon name="shield" size={30} color="#8EAF00" />
              </View>
            </Reveal>
            <Reveal index={1}>
              <Text className="mt-3 text-center text-[15px] font-semibold text-muted">{p.service ?? 'Payment'}</Text>
              <Text className="mt-1 text-center text-[32px] font-bold text-ink">{naira(total)}</Text>
            </Reveal>
          </View>
          <Reveal index={2}>
            <View className="gap-3.5 rounded-3xl bg-white p-4">
              <Line label="Service" value={p.service ?? 'MTN airtime'} />
              <Line label="Details" value={p.phone ?? '08012345678'} />
              <Line label="Amount" value={naira(amount)} />
              {fee > 0 ? <Line label="Fee" value={naira(fee)} /> : null}
              <Line label="Total" value={naira(total)} bold />
              <Line label="Pay with" value="Wallet" />
            </View>
          </Reveal>
          <Reveal index={3}>
            <View className="mt-4 flex-row items-center justify-center gap-2">
              <Icon name="lock" size={14} color="#777777" />
              <Text className="text-[13px] text-muted">You will be asked for your transaction PIN.</Text>
            </View>
          </Reveal>
        </View>
      </Screen>

      <PinSheet
        visible={sheet}
        subtitle={`Pay ${naira(total)} for ${p.service ?? 'this purchase'}`}
        onClose={() => setSheet(false)}
        onSuccess={() => {
          setSheet(false);
          router.replace({ pathname: '/receipt', params: { service: p.service ?? '', phone: p.phone ?? '', amount: String(amount), status } });
        }}
      />
    </>
  );
}
