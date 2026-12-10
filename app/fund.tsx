import { useState } from 'react';
import { Text, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';

const ACCOUNT = '0123456789';

export default function Fund() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await Clipboard.setStringAsync(ACCOUNT);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Screen title="Fund wallet" back>
      <View className="px-5 pt-2">
        <Reveal from="scale">
          <View className="overflow-hidden rounded-3xl bg-ink p-6">
            <View className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand/15" />
            <Text className="text-[13px] text-white/60">Transfer to this account</Text>
            <Text className="mt-2 text-[32px] font-bold tracking-widest text-white">{ACCOUNT}</Text>
            <Text className="mt-2 text-sm text-white">[BANK NAME]</Text>
            <Text className="text-sm text-white/60">[ACCOUNT NAME]</Text>
            <View className="mt-5">
              <Button label={copied ? 'Copied' : 'Copy account number'} variant="primary" icon={copied ? 'check' : 'copy'} onPress={copy} />
            </View>
          </View>
        </Reveal>
        <Reveal index={1}>
          <Text className="mx-1 mt-3.5 text-[13px] leading-5 text-muted">Transfers to this account are added to your wallet automatically.</Text>
        </Reveal>
        <Reveal index={2} style={{ marginTop: 24 }}>
          <Text className="text-base font-bold text-ink">Other ways to add money</Text>
          <PressableScale accessibilityRole="button" className="mt-2.5 h-[60px] flex-row items-center gap-3 rounded-2xl bg-white px-4">
            <Icon name="credit-card" size={22} />
            <Text className="flex-1 text-[15px] font-semibold text-ink">Pay with card</Text>
            <Icon name="chevron-right" size={18} color="#777777" />
          </PressableScale>
        </Reveal>
      </View>
    </Screen>
  );
}
