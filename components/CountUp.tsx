import { useCallback } from 'react';
import { TextInput } from 'react-native';
import { useFocusEffect } from 'expo-router';
import Animated, { Easing, useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';

const AnimatedInput = Animated.createAnimatedComponent(TextInput);

/** Counts a naira amount up from zero each time the screen is focused. */
export function CountUp({ value, color = '#FFFFFF', size = 34 }: { value: number; color?: string; size?: number }) {
  const v = useSharedValue(0);

  useFocusEffect(
    useCallback(() => {
      v.value = 0;
      v.value = withTiming(value, { duration: 900, easing: Easing.out(Easing.cubic) });
    }, [value, v]),
  );

  const animatedProps = useAnimatedProps(() => {
    const n = Math.round(v.value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return { text: '₦' + n + '.00', defaultValue: '₦' + n + '.00' } as object;
  });

  return (
    <AnimatedInput
      editable={false}
      pointerEvents="none"
      underlineColorAndroid="transparent"
      animatedProps={animatedProps}
      style={{ color, fontSize: size, fontWeight: '700', padding: 0 }}
    />
  );
}
