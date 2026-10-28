import { useEffect, useMemo } from "react";
import { Animated, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { BlurView } from "expo-blur";

import { useColors } from "@/hooks/use-colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

export function GlassSurface({ children, style, intensity = "regular", delay = 0 }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; intensity?: "soft" | "regular" | "strong"; delay?: number }) {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const progress = useMemo(() => new Animated.Value(0), []);
  useEffect(() => {
    Animated.spring(progress, { toValue: 1, delay, damping: 17, stiffness: 120, mass: 0.8, useNativeDriver: true }).start();
    return () => progress.stopAnimation();
  }, [delay, progress]);
  const opacity = intensity === "soft" ? 0.54 : intensity === "strong" ? 0.86 : 0.68;
  return (
    <Animated.View style={[styles.base, { backgroundColor: colors.surface, borderColor: colors.border, opacity: progress, transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }, { scale: progress.interpolate({ inputRange: [0, 1], outputRange: [0.985, 1] }) }] }, style, { shadowColor: colors.foreground, shadowOpacity: intensity === "strong" ? 0.13 : 0.07 }]}>
      <BlurView pointerEvents="none" intensity={intensity === "strong" ? 55 : intensity === "soft" ? 22 : 38} tint={colorScheme} style={StyleSheet.absoluteFill} />
      <View pointerEvents="none" style={[styles.highlight, { backgroundColor: colors.foreground, opacity: opacity * 0.04 }]} />
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: { overflow: "hidden", borderRadius: 24, borderWidth: 1, shadowOffset: { width: 0, height: 12 }, shadowRadius: 24, shadowOpacity: 0.08, elevation: 4 },
  highlight: { position: "absolute", top: 0, left: 0, right: 0, height: 1 },
});
