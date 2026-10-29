import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Platform } from "react-native";

import { HapticTab } from "@/components/haptic-tab";
import { useColors } from "@/hooks/use-colors";

export default function TabLayout() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const bottomPadding = Platform.OS === "web" ? 12 : Math.max(insets.bottom, 8);
  const tabBarHeight = 56 + bottomPadding;
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: { paddingTop: 8, paddingBottom: bottomPadding, height: tabBarHeight, backgroundColor: colors.background, borderTopColor: colors.border, borderTopWidth: 0.5 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Resumen", tabBarIcon: ({ color }) => <MaterialIcons size={23} name="space-dashboard" color={color} /> }} />
      <Tabs.Screen name="movimientos" options={{ title: "Movimientos", tabBarIcon: ({ color }) => <MaterialIcons size={23} name="swap-vert" color={color} /> }} />
      <Tabs.Screen name="presupuestos" options={{ title: "Presupuestos", tabBarIcon: ({ color }) => <MaterialIcons size={23} name="donut-large" color={color} /> }} />
      <Tabs.Screen name="ajustes" options={{ title: "Ajustes", tabBarIcon: ({ color }) => <MaterialIcons size={23} name="account-circle" color={color} /> }} />
    </Tabs>
  );
}
