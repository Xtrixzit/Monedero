import { useEffect, useMemo } from "react";
import { Animated, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { BlurView } from "expo-blur";

import { useColors } from "@/hooks/use-colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

export function GlassSurface({ children, style, intensity = "regular", delay = 0 }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; intensity?: "soft" | "regular" | "strong"; delay?: number }) {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const progress = useMemo(() => new Animated.Value(0), []);
  const ambient = useMemo(() => new Animated.Value(0), []);
  useEffect(() => {
    Animated.spring(progress, { toValue: 1, delay, damping: 17, stiffness: 120, mass: 0.8, useNativeDriver: true }).start();
    return () => progress.stopAnimation();
  }, [delay, progress]);
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(ambient, { toValue: 1, duration: 3200, useNativeDriver: true }),
      Animated.timing(ambient, { toValue: 0, duration: 3200, useNativeDriver: true }),
    ]));
    loop.start();
    return () => { loop.stop(); ambient.stopAnimation(); };
  }, [ambient]);
  const opacity = intensity === "soft" ? 0.62 : intensity === "strong" ? 0.94 : 0.82;
  return (
    <Animated.View style={[styles.base, { backgroundColor: colors.surface, borderColor: colors.border, opacity: progress, transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }, { scale: progress.interpolate({ inputRange: [0, 1], outputRange: [0.985, 1] }) }] }, style, { shadowColor: colors.foreground, shadowOpacity: intensity === "strong" ? 0.2 : 0.12 }]}> 
      <BlurView pointerEvents="none" intensity={intensity === "strong" ? 62 : intensity === "soft" ? 28 : 44} tint={colorScheme} style={StyleSheet.absoluteFill} />
      <Animated.View pointerEvents="none" style={[styles.sheen, { backgroundColor: colors.foreground, opacity: ambient.interpolate({ inputRange: [0, 1], outputRange: [0.015, opacity * 0.09] }), transform: [{ translateX: ambient.interpolate({ inputRange: [0, 1], outputRange: [-260, 460] }) }, { rotate: "18deg" }] }]} />
      <View pointerEvents="none" style={[styles.highlight, { backgroundColor: colors.foreground, opacity: opacity * 0.055 }]} />
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: { overflow: "hidden", borderRadius: 30, borderWidth: 1.5, shadowOffset: { width: 0, height: 14 }, shadowRadius: 30, shadowOpacity: 0.12, elevation: 7 },
  sheen: { position: "absolute", top: -80, left: 0, width: 180, height: 460 },
  highlight: { position: "absolute", top: 0, left: 0, right: 0, height: 1 },
});
