import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Reveal } from '@/components/Reveal';
import { Screen } from '@/components/Screen';
import { ServiceTile } from '@/components/ServiceTile';
import { SERVICE_GROUPS } from '@/lib/data';

export default function Services() {
  const router = useRouter();
  return (
    <Screen title="All services" back>
      <View className="px-5 pt-2">
        {SERVICE_GROUPS.map((g, i) => (
          <Reveal key={g.title} index={i} style={{ marginBottom: 12 }}>
            <View className="rounded-2xl bg-white p-4">
              <Text className="mb-3.5 text-sm font-bold text-muted">{g.title}</Text>
              <View className="flex-row flex-wrap gap-y-4">
                {g.items.map((s) => (
                  <View key={s.label} style={{ width: '25%' }}>
                    <ServiceTile icon={s.icon} label={s.label} onPress={() => s.href && router.push(s.href as never)} />
                  </View>
                ))}
              </View>
            </View>
          </Reveal>
        ))}
      </View>
    </Screen>
  );
}
