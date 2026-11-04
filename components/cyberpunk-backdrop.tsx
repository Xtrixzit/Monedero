import { useEffect, useMemo } from "react";
import { Animated, StyleSheet, View } from "react-native";
import Svg, { Circle, Line, Path, Polygon, Rect } from "react-native-svg";

import { useColors } from "@/hooks/use-colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

export function CyberpunkBackdrop() {
  const colors = useColors();
  const scheme = useColorScheme();
  const pulse = useMemo(() => new Animated.Value(0), []);
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 4400, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 0, duration: 4400, useNativeDriver: true }),
    ]));
    loop.start();
    return () => { loop.stop(); pulse.stopAnimation(); };
  }, [pulse]);

  const ink = scheme === "dark" ? "#FFFFFF" : "#111111";
  const opacity = scheme === "dark" ? 0.21 : 0.085;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [opacity * 0.72, opacity] }), transform: [{ translateY: pulse.interpolate({ inputRange: [0, 1], outputRange: [0, -5] }) }] }]}>
        <Svg width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="none">
          <Path d="M-20 126 C 42 76, 96 164, 154 106 S 276 45, 420 118" fill="none" stroke={colors.primary} strokeWidth="3" strokeLinecap="round" />
          <Path d="M-16 138 C 42 91, 95 178, 156 120 S 278 59, 420 132" fill="none" stroke={colors.secondary} strokeWidth="1.4" strokeDasharray="7 8" />
          <Path d="M18 260 L76 214 L111 231 L150 184 L191 216 L238 158 L302 202 L370 142" fill="none" stroke={colors.income} strokeWidth="2.5" strokeLinejoin="round" />
          <Line x1="30" y1="0" x2="30" y2="844" stroke={colors.primary} strokeWidth="1" strokeDasharray="3 13" />
          <Line x1="348" y1="0" x2="348" y2="844" stroke={colors.secondary} strokeWidth="1" strokeDasharray="2 16" />
          <Circle cx="323" cy="112" r="34" fill="none" stroke={colors.primary} strokeWidth="2" />
          <Circle cx="323" cy="112" r="45" fill="none" stroke={colors.secondary} strokeWidth="1" strokeDasharray="2 7" />
          <Rect x="272" y="92" width="101" height="42" rx="8" fill="none" stroke={colors.primary} strokeWidth="1.5" />
          <Line x1="280" y1="103" x2="352" y2="103" stroke={colors.primary} strokeWidth="2" />
          <Line x1="280" y1="114" x2="330" y2="114" stroke={ink} strokeWidth="1.5" />
          <Line x1="280" y1="123" x2="344" y2="123" stroke={colors.secondary} strokeWidth="1.5" />
          <Polygon points="12,662 58,628 76,650 113,615 137,642 179,601 205,633 256,596 282,626 328,587 398,638 398,844 0,844" fill={colors.secondary} opacity="0.11" />
          <Line x1="0" y1="738" x2="390" y2="690" stroke={colors.primary} strokeWidth="2" />
          <Line x1="0" y1="760" x2="390" y2="712" stroke={colors.income} strokeWidth="1" strokeDasharray="8 10" />
          <Path d="M72 704 l12 -20 12 20 -12 20 z M161 691 l12 -28 12 28 -12 28 z M278 677 l15 -36 15 36 -15 36 z" fill="none" stroke={ink} strokeWidth="2" />
        </Svg>
      </Animated.View>
    </View>
  );
}
