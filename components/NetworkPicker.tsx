import { Image, Text, View } from 'react-native';
import { NETWORKS, type Network } from '@/lib/data';
import { PressableScale } from './PressableScale';

export function NetworkLogo({ net, size = 36 }: { net: Network; size?: number }) {
  if (net.logo) {
    return <Image source={net.logo} style={{ width: size, height: size, borderRadius: size / 2 }} resizeMode="contain" accessibilityLabel={`${net.name} logo`} />;
  }
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: net.bg }}
      className="items-center justify-center"
    >
      <Text style={{ color: net.fg, fontSize: size * 0.28, fontWeight: '800' }}>{net.mark}</Text>
    </View>
  );
}

/** Four network tiles with a logo each. `value` is the network id. */
export function NetworkPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <View className="flex-row gap-2">
      {NETWORKS.map((n) => {
        const on = n.id === value;
        return (
          <View key={n.id} className="flex-1">
            <PressableScale
              onPress={() => onChange(n.id)}
              accessibilityRole="button"
              accessibilityLabel={n.name}
              className={`min-h-[76px] items-center justify-center gap-1.5 rounded-2xl border-[1.5px] px-0.5 py-1.5 ${on ? 'border-brand bg-brand-soft' : 'border-[#D3DAEA] bg-white'}`}
            >
              <NetworkLogo net={n} />
              <Text className="text-xs font-semibold text-ink">{n.name}</Text>
            </PressableScale>
          </View>
        );
      })}
    </View>
  );
}
