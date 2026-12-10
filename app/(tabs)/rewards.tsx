import { useState } from 'react';
import { Share, Text, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';

const CODE = '[REFERRAL CODE]';

export default function Rewards() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await Clipboard.setStringAsync(CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Screen title="Rewards" tabs>
      <View className="px-5 pt-4">
        <Reveal from="scale">
          <View className="items-center overflow-hidden rounded-3xl bg-ink px-5 py-8">
            <View className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-brand/15" />
            <View className="h-14 w-14 items-center justify-center rounded-full bg-brand">
              <Icon name="gift" size={26} color="#111111" />
            </View>
            <Text className="mt-4 text-xl font-bold text-white">Refer a friend</Text>
            <Text className="mt-1 text-center text-sm text-white/60">Share your code and earn when they join.</Text>
            <View className="mt-5 rounded-xl bg-white/10 px-5 py-3">
              <Text className="text-lg font-bold tracking-widest text-brand">{CODE}</Text>
            </View>
          </View>
        </Reveal>
        <Reveal index={1} style={{ marginTop: 16, gap: 12 }}>
          <Button label={copied ? 'Copied' : 'Copy code'} variant="outline" icon={copied ? 'check' : 'copy'} onPress={copy} />
          <Button label="Share with friends" icon="share-2" onPress={() => Share.share({ message: `Join me on [BRAND]. Use my code ${CODE}.` })} />
        </Reveal>
      </View>
    </Screen>
  );
}
