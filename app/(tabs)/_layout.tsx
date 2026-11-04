import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Platform, View } from "react-native";

import { HapticTab } from "@/components/haptic-tab";
import { useColors } from "@/hooks/use-colors";
import { HACKER_FONT } from "@/lib/typography";

export default function TabLayout() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const bottomPadding = Platform.OS === "web" ? 12 : Math.max(insets.bottom, 8);
  const tabBarHeight = 56 + bottomPadding;
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Tabs
      detachInactiveScreens={false}
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: { paddingTop: 8, paddingBottom: bottomPadding, height: tabBarHeight, backgroundColor: colors.surface, borderTopColor: colors.primary, borderTopWidth: 1 },
        tabBarLabelStyle: { fontSize: 10, fontWeight: "700", fontFamily: HACKER_FONT, letterSpacing: 0.2 },
      }}
      >
      <Tabs.Screen name="index" options={{ title: "Resumen", tabBarIcon: ({ color }) => <MaterialIcons size={23} name="space-dashboard" color={color} /> }} />
      <Tabs.Screen name="movimientos" options={{ title: "Movimientos", tabBarIcon: ({ color }) => <MaterialIcons size={23} name="swap-vert" color={color} /> }} />
      <Tabs.Screen name="presupuestos" options={{ title: "Presupuestos", tabBarIcon: ({ color }) => <MaterialIcons size={23} name="donut-large" color={color} /> }} />
      <Tabs.Screen name="ajustes" options={{ title: "Ajustes", tabBarIcon: ({ color }) => <MaterialIcons size={23} name="account-circle" color={color} /> }} />
      </Tabs>
    </View>
  );
}
