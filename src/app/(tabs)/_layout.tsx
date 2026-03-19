import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#0d0d0d', borderTopColor: '#1a1a1a' },
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#555',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Assets', tabBarIcon: () => null }}
      />
      <Tabs.Screen
        name="assets"
        options={{ href: null }}
      />
    </Tabs>
  );
}
