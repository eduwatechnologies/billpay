import { View, Text } from 'react-native';
import { Tabs, usePathname, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, type IconName } from '@/components/Icon';
import { PressableScale } from '@/components/PressableScale';

type Item = { label: string; icon: IconName; path: string };

const LEFT: Item[] = [
  { label: 'Home', icon: 'home', path: '/(tabs)' },
  { label: 'Activity', icon: 'list', path: '/(tabs)/history' },
];
const RIGHT: Item[] = [
  { label: 'Rewards', icon: 'gift', path: '/(tabs)/rewards' },
  { label: 'Profile', icon: 'user', path: '/(tabs)/profile' },
];

function NavItem({ item, active, onPress }: { item: Item; active: boolean; onPress: () => void }) {
  return (
    <PressableScale onPress={onPress} accessibilityRole="button" accessibilityLabel={item.label} wrapperClassName="flex-1" className="items-center gap-1 py-1.5">
      <Icon name={item.icon} size={22} color={active ? '#B6E000' : '#8A8A8A'} />
      <Text className={`text-[10.5px] font-semibold ${active ? 'text-brand' : 'text-white/45'}`}>{item.label}</Text>
    </PressableScale>
  );
}

/**
 * A floating black bottom navigation with lime active states and a raised
 * lime quick-action button in the centre. The default tab bar is hidden and
 * this bar is overlaid on the tab screens.
 */
export function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  const isActive = (path: string) => (path === '/(tabs)' ? pathname === '/' : pathname.startsWith(`/${path.split('/').pop()}`));

  return (
    <View className="absolute bottom-0 left-0 right-0 rounded-t-[26px] bg-ink" style={{ paddingBottom: insets.bottom, shadowColor: '#111111', shadowOpacity: 0.18, shadowRadius: 16, shadowOffset: { width: 0, height: -4 }, elevation: 12 }}>
      <View className="flex-row items-center px-2 pt-2">
        {LEFT.map((item) => (
          <NavItem key={item.label} item={item} active={isActive(item.path)} onPress={() => router.navigate(item.path as never)} />
        ))}

        <View className="w-16 items-center">
          <PressableScale
            onPress={() => router.navigate('/services' as never)}
            accessibilityRole="button"
            accessibilityLabel="All services"
            className="-mt-7 h-14 w-14 items-center justify-center rounded-full bg-brand"
          >
            <Icon name="plus" size={26} color="#111111" />
          </PressableScale>
        </View>

        {RIGHT.map((item) => (
          <NavItem key={item.label} item={item} active={isActive(item.path)} onPress={() => router.navigate(item.path as never)} />
        ))}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <Tabs
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            tabBarStyle: { display: 'none' },
          }}
        >
          <Tabs.Screen name="index" options={{ title: 'Home' }} />
          <Tabs.Screen name="history" options={{ title: 'Activity' }} />
          <Tabs.Screen name="rewards" options={{ title: 'Rewards' }} />
          <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
        </Tabs>
      </View>
      <BottomNav />
    </View>
  );
}
