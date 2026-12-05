import { Text, View } from 'react-native';
import type { TxStatus } from '@/lib/data';

const map = {
  success: { label: 'Successful', box: 'bg-success-soft', text: 'text-success' },
  pending: { label: 'Pending', box: 'bg-warn-soft', text: 'text-warn' },
  failed: { label: 'Failed', box: 'bg-danger-soft', text: 'text-danger' },
} as const;

export function StatusBadge({ status }: { status: TxStatus }) {
  const m = map[status];
  return (
    <View className={`self-end rounded-lg px-2 py-0.5 ${m.box}`}>
      <Text className={`text-[11px] font-semibold ${m.text}`}>{m.label}</Text>
    </View>
  );
}
