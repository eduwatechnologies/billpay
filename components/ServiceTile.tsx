import { Text, View } from 'react-native';
import { Icon, type IconName } from './Icon';
import { PressableScale } from './PressableScale';

export function ServiceTile({ icon, label, onPress }: { icon: IconName; label: string; onPress?: () => void }) {
  return (
    <PressableScale onPress={onPress} accessibilityRole="button" accessibilityLabel={label} className="items-center gap-2 py-1">
      <View className="h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft">
        <Icon name={icon} size={23} color="#8EAF00" />
      </View>
      <Text className="text-[11.5px] font-semibold text-ink" numberOfLines={1}>{label}</Text>
    </PressableScale>
  );
}
