import { Modal, Pressable, Text, View } from 'react-native';
import { Icon } from './Icon';
import { PressableScale } from './PressableScale';
import type { AppUpdate } from '@/lib/data';

type Props = {
  update: AppUpdate;
  visible: boolean;
  onClose: () => void;
};

/** A centered popup that shares a product update with the user. */
export function UpdateModal({ update, visible, onClose }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable className="flex-1 items-center justify-center bg-black/50 px-6" onPress={onClose} accessibilityLabel="Close">
        <Pressable className="w-full max-w-[420px] overflow-hidden rounded-3xl bg-white" onPress={() => {}}>
          <View className="bg-brand px-6 pb-6 pt-7">
            <View className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
            <View className="absolute -bottom-8 -left-5 h-20 w-20 rounded-full bg-white/5" />
            <View className="flex-row items-center justify-between">
              <View className="h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                <Icon name="bell" size={22} color="#FFFFFF" />
              </View>
              <PressableScale onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" className="h-9 w-9 items-center justify-center rounded-full bg-white/20">
                <Icon name="x" size={18} color="#FFFFFF" />
              </PressableScale>
            </View>
            <Text className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-white/80">What&apos;s new · {update.version}</Text>
            <Text className="mt-1 text-[22px] font-bold leading-7 text-white">{update.title}</Text>
          </View>

          <View className="px-6 py-6">
            <Text className="text-[15px] leading-[22px] text-muted">{update.body}</Text>
            {update.highlights.map((h) => (
              <View key={h} className="mt-3.5 flex-row items-start gap-3">
                <View className="mt-0.5 h-6 w-6 items-center justify-center rounded-full bg-brand-soft">
                  <Icon name="check" size={14} color="#1F4FD8" />
                </View>
                <Text className="flex-1 text-[14px] leading-5 text-ink">{h}</Text>
              </View>
            ))}
          </View>

          <View className="px-6 pb-6">
            <PressableScale onPress={onClose} accessibilityRole="button" accessibilityLabel={update.cta} className="h-[54px] items-center justify-center rounded-2xl bg-brand">
              <Text className="text-base font-bold text-white">{update.cta}</Text>
            </PressableScale>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
