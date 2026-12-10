import { Text } from 'react-native';
import { PressableScale } from './PressableScale';

export function Chip({ label, selected, onPress }: { label: string; selected?: boolean; onPress?: () => void }) {
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      className={`h-11 items-center justify-center rounded-[14px] border-[1.5px] px-[18px] ${selected ? 'border-brand bg-brand-soft' : 'border-line bg-white'}`}
    >
      <Text className={`text-sm font-semibold ${selected ? 'text-brand-dark' : 'text-ink'}`}>{label}</Text>
    </PressableScale>
  );
}
