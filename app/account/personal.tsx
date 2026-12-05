import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';

export default function PersonalDetails() {
  const [f, setF] = useState({ first: '', last: '', email: '', phone: '08012345678' });
  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }));

  return (
    <Screen title="Personal details" back footer={<Button label="Save changes" />}>
      <View className="px-6 pb-4 pt-2">
        <Reveal>
          <View className="flex-row gap-3">
            <View className="flex-1"><Field label="First name" value={f.first} onChangeText={set('first')} placeholder="[First name]" /></View>
            <View className="flex-1"><Field label="Last name" value={f.last} onChangeText={set('last')} placeholder="[Last name]" /></View>
          </View>
        </Reveal>
        <Reveal index={1}>
          <Field label="Email" value={f.email} onChangeText={set('email')} keyboardType="email-address" autoCapitalize="none" placeholder="you@email.com" />
        </Reveal>
        <Reveal index={2}>
          <Field label="Phone number" value={f.phone} onChangeText={set('phone')} keyboardType="phone-pad" editable={false} />
        </Reveal>
      </View>
    </Screen>
  );
}
