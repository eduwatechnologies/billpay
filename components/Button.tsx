import { Text } from 'react-native';
import { Icon, type IconName } from './Icon';
import { PressableScale } from './PressableScale';

type Props = { label: string; onPress?: () => void; variant?: 'primary' | 'dark' | 'outline' | 'light'; icon?: IconName; disabled?: boolean };

const box = {
  primary: 'bg-brand',
  dark: 'bg-ink',
  outline: 'border-[1.5px] border-brand-dark bg-white',
  light: 'bg-white',
} as const;
const text = { primary: 'text-ink', dark: 'text-white', outline: 'text-brand-dark', light: 'text-ink' } as const;
const tint = { primary: '#111111', dark: '#FFFFFF', outline: '#8EAF00', light: '#111111' } as const;

export function Button({ label, onPress, variant = 'primary', icon, disabled }: Props) {
  return (
    <PressableScale
      wrapperClassName="w-full"
      className={`h-[54px] flex-row items-center justify-center gap-2 rounded-2xl ${box[variant]} ${disabled ? 'opacity-40' : ''}`}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {icon ? <Icon name={icon} size={20} color={tint[variant]} /> : null}
      <Text className={`text-base font-bold ${text[variant]}`}>{label}</Text>
    </PressableScale>
  );
}
