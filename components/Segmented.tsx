import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

type Props = { options: string[]; value: string; onChange: (v: string) => void };

/** Two or more options with a pill that slides to the selected one. */
export function Segmented({ options, value, onChange }: Props) {
  const [w, setW] = useState(0);
  const x = useSharedValue(0);
  const seg = w / options.length;
  const idx = Math.max(0, options.indexOf(value));

  useEffect(() => {
    x.value = withSpring(idx * seg, { damping: 16, stiffness: 220 });
  }, [idx, seg, x]);

  const pill = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));

  return (
    <View className="flex-row rounded-2xl bg-brand-soft p-1" onLayout={(e) => setW(e.nativeEvent.layout.width - 8)}>
      <Animated.View style={[{ position: 'absolute', top: 4, left: 4, height: 44, width: seg, borderRadius: 11, backgroundColor: '#1F4FD8' }, pill]} />
      {options.map((o) => (
        <Pressable
          key={o}
          accessibilityRole="button"
          onPress={() => {
            Haptics.selectionAsync();
            onChange(o);
          }}
          className="h-11 flex-1 items-center justify-center"
        >
          <Text className={`text-sm font-bold ${o === value ? 'text-white' : 'text-brand'}`}>{o}</Text>
        </Pressable>
      ))}
    </View>
  );
}
