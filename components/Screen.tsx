import type { ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from './Icon';
import { PressableScale } from './PressableScale';

type Props = {
  title?: string;
  /** Shows a back arrow. Use on pushed screens, not on tabs. */
  back?: boolean;
  /** Extra space at the bottom so content clears the tab bar. */
  tabs?: boolean;
  footer?: ReactNode;
  /** Optional control on the right of the title bar. */
  action?: ReactNode;
  children: ReactNode;
};

export function Screen({ title, back, tabs, footer, action, children }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <View className="flex-1 bg-surface">
      {title ? (
        <View className="flex-row items-center gap-2 border-b border-line bg-white px-3 pb-3" style={{ paddingTop: insets.top + 8 }}>
          {back ? (
            <PressableScale onPress={() => router.back()} className="h-11 w-11 items-center justify-center" accessibilityLabel="Back">
              <Icon name="chevron-left" size={26} color="#111111" />
            </PressableScale>
          ) : (
            <View className="w-2" />
          )}
          <Text className="flex-1 text-xl font-bold text-ink">{title}</Text>
          {action}
        </View>
      ) : null}
      <ScrollView
        className="flex-1"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: tabs ? 108 : 16 }}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
      {footer ? <View className="border-t border-line bg-white px-5" style={{ paddingBottom: insets.bottom + 16, paddingTop: 12 }}>{footer}</View> : null}
    </View>
  );
}
