import { useState, type ReactNode } from 'react';
import { Text, TextInput, View, type TextInputProps } from 'react-native';
import { Icon } from './Icon';
import { PressableScale } from './PressableScale';

type Props = TextInputProps & { label: string; prefix?: ReactNode; reveal?: boolean };

export function Field({ label, prefix, reveal, secureTextEntry, style, ...rest }: Props) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(!!secureTextEntry);

  return (
    <View className="mt-4">
      <Text className="mb-2 text-[13px] font-semibold text-muted">{label}</Text>
      <View className={`h-[52px] flex-row items-center gap-2 rounded-xl border-[1.5px] bg-white px-4 ${focused ? 'border-brand' : 'border-[#D3DAEA]'}`}>
        {prefix ? <Text className="text-base font-semibold text-muted">{prefix}</Text> : null}
        <TextInput
          {...rest}
          style={[{ paddingVertical: 0, textAlignVertical: 'center' }, style]}
          secureTextEntry={hidden}
          accessibilityLabel={label}
          placeholderTextColor="#8A93A6"
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          className="flex-1 self-stretch text-base text-ink"
        />
        {reveal ? (
          <PressableScale onPress={() => setHidden((h) => !h)} accessibilityRole="button" accessibilityLabel={hidden ? 'Show password' : 'Hide password'} className="h-10 w-10 items-center justify-center">
            <Icon name={hidden ? 'eye' : 'eye-off'} size={20} color="#4A5468" />
          </PressableScale>
        ) : null}
      </View>
    </View>
  );
}
