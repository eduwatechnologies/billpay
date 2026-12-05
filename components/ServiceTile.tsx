import { Text } from 'react-native';
import { View } from 'react-native';
import { Icon, type IconName } from './Icon';
import { PressableScale } from './PressableScale';

export function ServiceTile({ icon, label, onPress }: { icon: IconName; label: string; onPress?: () => void }) {
  return (
    <PressableScale onPress={onPress} accessibilityRole="button" accessibilityLabel={label} className="items-center gap-2 py-1">
      <View className="h-[52px] w-[52px] items-center justify-center rounded-full bg-brand-soft">
        <Icon name={icon} size={22} />
      </View>
      <Text className="text-xs font-medium text-ink">{label}</Text>
    </PressableScale>
  );
}
