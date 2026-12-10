import { useState } from 'react';
import { Linking, Text, View } from 'react-native';
import { Icon, type IconName } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';

const CHANNELS: { icon: IconName; label: string; body: string; action: string }[] = [
  { icon: 'phone', label: 'Call support', body: 'Mon–Sat, 8am–8pm', action: 'tel:+2348000000000' },
  { icon: 'message-circle', label: 'WhatsApp', body: 'Chat with an agent', action: 'https://wa.me/2348000000000' },
  { icon: 'mail', label: 'Email', body: 'support@[BRAND].com', action: 'mailto:support@[brand].com' },
];

const FAQ: { q: string; a: string }[] = [
  { q: 'How do I fund my wallet?', a: 'Transfer to your dedicated virtual account from the Home screen. Your balance updates automatically.' },
  { q: 'Why is my transaction pending?', a: 'Some services take a moment to confirm with the provider. You will be notified as soon as it settles.' },
  { q: 'What if a payment fails?', a: 'Failed payments are refunded to your wallet automatically. Check the transaction receipt for the status.' },
  { q: 'How do I reset my transaction PIN?', a: 'Go to Profile, open Transaction PIN and follow the steps to set a new one.' },
];

export default function Support() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Screen title="Help and support" back>
      <View className="px-5 pt-4">
        <Reveal>
          <View className="gap-2.5">
            {CHANNELS.map((c) => (
              <PressableScale key={c.label} onPress={() => Linking.openURL(c.action)} accessibilityRole="button" accessibilityLabel={c.label} className="flex-row items-center gap-3 rounded-3xl bg-white p-4">
                <View className="h-11 w-11 items-center justify-center rounded-full bg-brand-soft"><Icon name={c.icon} size={20} color="#8EAF00" /></View>
                <View className="flex-1">
                  <Text className="text-[15px] font-semibold text-ink">{c.label}</Text>
                  <Text className="mt-0.5 text-xs text-muted">{c.body}</Text>
                </View>
                <Icon name="chevron-right" size={18} color="#777777" />
              </PressableScale>
            ))}
          </View>
        </Reveal>
        <Reveal index={1} style={{ marginTop: 20 }}>
          <Text className="mb-2.5 text-base font-bold text-ink">Frequently asked</Text>
          <View className="overflow-hidden rounded-3xl bg-white">
            {FAQ.map((f, i) => (
              <View key={f.q} className={i === FAQ.length - 1 ? '' : 'border-b border-line'}>
                <PressableScale onPress={() => setOpen(open === i ? null : i)} accessibilityRole="button" accessibilityLabel={f.q} className="min-h-[56px] flex-row items-center gap-3 px-4 py-3">
                  <Text className="flex-1 text-[15px] font-medium text-ink">{f.q}</Text>
                  <Icon name={open === i ? 'minus' : 'plus'} size={18} color="#777777" />
                </PressableScale>
                {open === i ? <Text className="px-4 pb-4 text-[13px] leading-5 text-muted">{f.a}</Text> : null}
              </View>
            ))}
          </View>
        </Reveal>
      </View>
    </Screen>
  );
}
