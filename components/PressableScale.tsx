import type { ReactNode } from 'react';
import { Pressable, type AccessibilityState, type GestureResponderEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

type Props = {
  children: ReactNode;
  onPress?: (e: GestureResponderEvent) => void;
  className?: string;
  wrapperClassName?: string;
  disabled?: boolean;
  accessibilityLabel?: string;
  accessibilityRole?: 'button' | 'link' | 'switch';
  accessibilityState?: AccessibilityState;
};

/** A pressable that springs down a little while held, with a light haptic tick. */
export function PressableScale({ children, onPress, className, wrapperClassName, disabled, ...a11y }: Props) {
  const s = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));

  return (
    <Animated.View style={style} className={wrapperClassName}>
      <Pressable
        {...a11y}
        disabled={disabled}
        className={className}
        onPressIn={() => (s.value = withSpring(0.95, { damping: 15, stiffness: 320 }))}
        onPressOut={() => (s.value = withSpring(1, { damping: 12, stiffness: 260 }))}
        onPress={(e) => {
          Haptics.selectionAsync();
          onPress?.(e);
        }}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
}
