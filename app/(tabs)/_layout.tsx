import { Tabs } from 'expo-router';
import { Icon, type IconName } from '@/components/Icon';

const tab = (name: IconName) => ({ color }: { color: string }) => <Icon name={name} size={22} color={color} />;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        tabBarActiveTintColor: '#1F4FD8',
        tabBarInactiveTintColor: '#4A5468',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarStyle: { backgroundColor: '#FFFFFF', borderTopColor: '#E2E7F3' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: tab('home') }} />
      <Tabs.Screen name="history" options={{ title: 'History', tabBarIcon: tab('clock') }} />
      <Tabs.Screen name="rewards" options={{ title: 'Rewards', tabBarIcon: tab('gift') }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: tab('user') }} />
    </Tabs>
  );
}
