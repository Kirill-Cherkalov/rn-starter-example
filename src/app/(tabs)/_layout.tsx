import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="assets"
        options={{ title: "Assets", tabBarIcon: () => null }}
      />
      <Tabs.Screen
        name="user-profile"
        options={{ title: "Profile", tabBarIcon: () => null }}
      />
    </Tabs>
  );
}
