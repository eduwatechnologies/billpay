import { useRef } from 'react';
import { Text, TextInput, View } from 'react-native';

type Props = { value: string; onChange: (v: string) => void; length?: number };

/** Six (or `length`) code boxes backed by one hidden numeric input. */
export function OtpInput({ value, onChange, length = 6 }: Props) {
  const ref = useRef<TextInput>(null);

  return (
    <View className="relative mt-4 flex-row gap-2">
      {Array.from({ length }).map((_, i) => {
        const char = value[i] ?? '';
        const active = i === value.length;
        return (
          <View key={i} className={`h-[58px] flex-1 items-center justify-center rounded-xl border-[1.5px] bg-white ${char || active ? 'border-brand' : 'border-[#D3DAEA]'}`}>
            <Text className="text-xl font-bold text-ink">{char}</Text>
          </View>
        );
      })}
      <TextInput
        ref={ref}
        value={value}
        onChangeText={(t) => onChange(t.replace(/\D/g, '').slice(0, length))}
        keyboardType="number-pad"
        maxLength={length}
        autoFocus
        caretHidden
        accessibilityLabel="Verification code"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0 }}
      />
    </View>
  );
}
