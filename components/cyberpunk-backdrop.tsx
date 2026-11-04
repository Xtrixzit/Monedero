import { useEffect, useMemo } from "react";
import { Animated, StyleSheet, View } from "react-native";
import Svg, { Circle, Line, Path, Polygon, Rect, Text as SvgText } from "react-native-svg";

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

  const ink = scheme === "dark" ? "#FFFFFF" : "#08140E";
  const neon = scheme === "dark" ? "#B6FF00" : "#176B52";
  const cyan = scheme === "dark" ? "#49E7FF" : "#087EA4";
  const opacity = scheme === "dark" ? 0.24 : 0.09;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [opacity * 0.7, opacity] }), transform: [{ translateY: pulse.interpolate({ inputRange: [0, 1], outputRange: [0, -5] }) }] }]}>
        <Svg width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="none">
          {/* Grid de terminal y rutas de transferencia */}
          <Path d="M-20 126 C 42 76, 96 164, 154 106 S 276 45, 420 118" fill="none" stroke={neon} strokeWidth="3" strokeLinecap="round" />
          <Path d="M-16 138 C 42 91, 95 178, 156 120 S 278 59, 420 132" fill="none" stroke={cyan} strokeWidth="1.4" strokeDasharray="7 8" />
          <Line x1="30" y1="0" x2="30" y2="844" stroke={neon} strokeWidth="1" strokeDasharray="3 13" />
          <Line x1="348" y1="0" x2="348" y2="844" stroke={cyan} strokeWidth="1" strokeDasharray="2 16" />
          <Line x1="0" y1="188" x2="390" y2="188" stroke={neon} strokeWidth="0.8" strokeDasharray="2 12" />
          <Line x1="0" y1="536" x2="390" y2="536" stroke={cyan} strokeWidth="0.8" strokeDasharray="2 12" />

          {/* Banco / bóveda con columnas y escudo */}
          <Path d="M18 318 L104 280 L190 318 Z" fill="none" stroke={neon} strokeWidth="2" />
          <Line x1="31" y1="326" x2="177" y2="326" stroke={neon} strokeWidth="2" />
          {[42, 68, 94, 120, 146].map((x) => <Line key={x} x1={x} y1="326" x2={x} y2="382" stroke={ink} strokeWidth="3" />)}
          <Line x1="26" y1="388" x2="183" y2="388" stroke={neon} strokeWidth="2" />
          <Path d="M246 276 L300 292 L294 342 C286 361 265 369 246 342Z" fill="none" stroke={cyan} strokeWidth="2" />
          <Path d="M270 300 v30 M255 315 h30" stroke={cyan} strokeWidth="2" strokeLinecap="round" />

          {/* Terminal de operaciones */}
          <Rect x="238" y="78" width="140" height="104" rx="7" fill="none" stroke={cyan} strokeWidth="1.5" />
          <Line x1="248" y1="95" x2="290" y2="95" stroke={neon} strokeWidth="2" />
          <Line x1="248" y1="109" x2="356" y2="109" stroke={ink} strokeWidth="1.5" />
          <Line x1="248" y1="122" x2="338" y2="122" stroke={cyan} strokeWidth="1.5" />
          <Line x1="248" y1="135" x2="350" y2="135" stroke={neon} strokeWidth="1.5" />
          <Line x1="248" y1="148" x2="314" y2="148" stroke={ink} strokeWidth="1.5" />
          <SvgText x="248" y="169" fill={neon} fontSize="8" fontFamily="monospace" letterSpacing="1">VAULT://LOCAL</SvgText>

          {/* HUD de saldo y transferencias */}
          <Circle cx="323" cy="232" r="36" fill="none" stroke={neon} strokeWidth="2" />
          <Circle cx="323" cy="232" r="46" fill="none" stroke={cyan} strokeWidth="1" strokeDasharray="2 7" />
          <Path d="M302 232h42 M323 211v42" stroke={neon} strokeWidth="1" />
          <SvgText x="292" y="276" fill={cyan} fontSize="7" fontFamily="monospace">SECURE_LEDGER</SvgText>

          {/* Skyline / graffiti financiero */}
          <Polygon points="12,662 58,628 76,650 113,615 137,642 179,601 205,633 256,596 282,626 328,587 398,638 398,844 0,844" fill={cyan} opacity="0.11" />
          <Line x1="0" y1="738" x2="390" y2="690" stroke={neon} strokeWidth="2" />
          <Line x1="0" y1="760" x2="390" y2="712" stroke={cyan} strokeWidth="1" strokeDasharray="8 10" />
          <Path d="M72 704 l12 -20 12 20 -12 20 z M161 691 l12 -28 12 28 -12 28 z M278 677 l15 -36 15 36 -15 36 z" fill="none" stroke={ink} strokeWidth="2" />
          <SvgText x="18" y="814" fill={neon} fontSize="8" fontFamily="monospace" letterSpacing="1.5">// MONEY IS CODE // TRUST LOCAL //</SvgText>
        </Svg>
      </Animated.View>
    </View>
  );
}
