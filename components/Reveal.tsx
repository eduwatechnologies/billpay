import { useCallback, type ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { useFocusEffect } from 'expo-router';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

type Props = {
  children: ReactNode;
  /** Position in the stagger. Each step adds `step` ms of delay. */
  index?: number;
  step?: number;
  from?: 'bottom' | 'left' | 'right' | 'scale';
  style?: StyleProp<ViewStyle>;
};

/**
 * Fades and slides its children in. Replays every time the screen gains focus,
 * so tab screens animate again when you switch back to them.
 */
export function Reveal({ children, index = 0, step = 80, from = 'bottom', style }: Props) {
  const p = useSharedValue(0);

  useFocusEffect(
    useCallback(() => {
      p.value = 0;
      p.value = withDelay(index * step, withTiming(1, { duration: 520, easing: Easing.out(Easing.cubic) }));
    }, [index, step, p]),
  );

  const animated = useAnimatedStyle(() => {
    const t = 1 - p.value;
    return {
      opacity: p.value,
      transform: [
        { translateY: from === 'bottom' ? t * 28 : 0 },
        { translateX: from === 'left' ? -t * 28 : from === 'right' ? t * 28 : 0 },
        { scale: from === 'scale' ? 0.9 + p.value * 0.1 : 1 },
      ],
    };
  });

  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}
