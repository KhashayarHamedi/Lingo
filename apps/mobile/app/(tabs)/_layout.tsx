import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#a78bfa" }}>
      <Tabs.Screen name="dashboard" options={{ title: "Dashboard", headerTitle: "Morph" }} />
      <Tabs.Screen name="new" options={{ title: "New" }} />
    </Tabs>
  );
}
