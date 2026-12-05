import { useEffect, useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from './Icon';
import { PressableScale } from './PressableScale';

// Demo PIN for the prototype. Replace with a real check against the backend.
const DEMO_PIN = '1234';
const KEYS: string[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];

type Props = {
  visible: boolean;
  /** Shown under the title, e.g. "Pay ₦500.00". */
  subtitle: string;
  onClose: () => void;
  onSuccess: () => void;
};

/** A bottom sheet that collects and checks the 4-digit transaction PIN. */
export function PinSheet({ visible, subtitle, onClose, onSuccess }: Props) {
  const insets = useSafeAreaInsets();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    if (visible) {
      setPin('');
      setError(false);
    }
  }, [visible]);

  const press = (k: string) => {
    if (k === '') return;
    if (k === 'del') {
      setError(false);
      setPin((p) => p.slice(0, -1));
      return;
    }
    if (pin.length >= 4) return;
    const next = pin + k;
    setPin(next);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === DEMO_PIN) onSuccess();
        else {
          setError(true);
          setPin('');
        }
      }, 160);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <Pressable className="flex-1 justify-end bg-black/45" onPress={onClose} accessibilityLabel="Close">
        <Pressable className="rounded-t-[28px] bg-white px-6 pt-5" style={{ paddingBottom: insets.bottom + 16 }} onPress={() => {}}>
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-lg font-bold text-ink">Enter transaction PIN</Text>
            <PressableScale onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" className="h-9 w-9 items-center justify-center rounded-full bg-surface">
              <Icon name="x" size={18} color="#0F1B3D" />
            </PressableScale>
          </View>
          <Text className="text-center text-sm text-muted">{subtitle}</Text>

          <View className="mt-6 flex-row justify-center gap-4">
            {[0, 1, 2, 3].map((i) => (
              <View key={i} className={`h-4 w-4 rounded-full border-2 ${i < pin.length ? 'border-brand bg-brand' : 'border-[#D3DAEA] bg-white'}`} />
            ))}
          </View>

          <View className="mt-3 h-5 items-center">
            {error ? <Text className="text-[13px] font-medium text-danger">Incorrect PIN. Please try again.</Text> : null}
          </View>

          <View className="mt-2 flex-row flex-wrap">
            {KEYS.map((k, i) => (
              <View key={i} style={{ width: '33.333%' }} className="items-center py-2">
                {k === '' ? (
                  <View className="h-16 w-16" />
                ) : (
                  <PressableScale onPress={() => press(k)} accessibilityRole="button" accessibilityLabel={k === 'del' ? 'Delete' : k} className="h-16 w-16 items-center justify-center rounded-full bg-surface">
                    {k === 'del' ? <Icon name="delete" size={22} color="#0F1B3D" /> : <Text className="text-2xl font-semibold text-ink">{k}</Text>}
                  </PressableScale>
                )}
              </View>
            ))}
          </View>

          <Text className="mt-3 text-center text-xs text-muted">Demo PIN: {DEMO_PIN}</Text>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
