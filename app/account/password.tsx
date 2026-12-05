import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/Button';
import { Field } from '@/components/Field';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';

export default function ChangePassword() {
  const router = useRouter();
  const [current, setCurrent] = useState('');
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const valid = current.length > 0 && pw.length >= 6 && pw === confirm;

  return (
    <Screen title="Change password" back footer={<Button label="Save password" disabled={!valid} onPress={() => router.back()} />}>
      <View className="px-6 pb-4 pt-2">
        <Reveal>
          <Field label="Current password" value={current} onChangeText={setCurrent} secureTextEntry />
        </Reveal>
        <Reveal index={1}>
          <Field label="New password" value={pw} onChangeText={setPw} secureTextEntry placeholder="At least 6 characters" />
        </Reveal>
        <Reveal index={2}>
          <Field label="Confirm new password" value={confirm} onChangeText={setConfirm} secureTextEntry />
        </Reveal>
        {pw.length > 0 && confirm.length > 0 && pw !== confirm ? (
          <Reveal index={3}>
            <Text className="mt-2 text-[13px] text-danger">Passwords do not match.</Text>
          </Reveal>
        ) : null}
      </View>
    </Screen>
  );
}
