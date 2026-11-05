import { useEffect, useMemo } from "react";
import { Animated, StyleSheet, View } from "react-native";
import Svg, { Circle, Defs, Ellipse, G, Line, LinearGradient, Path, Polygon, Rect, Stop, Text as SvgText } from "react-native-svg";

import { useColors } from "@/hooks/use-colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useThemeContext } from "@/lib/theme-provider";

export function CyberpunkBackdrop() {
  const colors = useColors();
  const scheme = useColorScheme();
  const { themePreset } = useThemeContext();
  const pulse = useMemo(() => new Animated.Value(0), []);
  const drift = useMemo(() => new Animated.Value(0), []);
  const flicker = useMemo(() => new Animated.Value(0), []);
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 4400, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 0, duration: 4400, useNativeDriver: true }),
    ]));
    const driftLoop = Animated.loop(Animated.sequence([
      Animated.timing(drift, { toValue: 1, duration: 9000, useNativeDriver: true }),
      Animated.timing(drift, { toValue: 0, duration: 9000, useNativeDriver: true }),
    ]));
    const flickerLoop = Animated.loop(Animated.sequence([
      Animated.timing(flicker, { toValue: 1, duration: 1800, useNativeDriver: true }),
      Animated.delay(700),
      Animated.timing(flicker, { toValue: 0, duration: 1200, useNativeDriver: true }),
      Animated.delay(2500),
    ]));
    loop.start(); driftLoop.start(); flickerLoop.start();
    return () => { loop.stop(); driftLoop.stop(); flickerLoop.stop(); pulse.stopAnimation(); drift.stopAnimation(); flicker.stopAnimation(); };
  }, [drift, flicker, pulse]);

  const ink = colors.text;
  const neon = colors.primary;
  const cyan = colors.income;
  const accent = colors.secondary;
  const alert = colors.expense;
  const opacity = scheme === "dark" ? 0.38 : 0.22;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: flicker.interpolate({ inputRange: [0, 1], outputRange: [0.58, 0.9] }), transform: [{ translateX: drift.interpolate({ inputRange: [0, 1], outputRange: [-10, 10] }) }] }]}>
        <Svg width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="none">
          <Defs><LinearGradient id="floatGlow" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={neon} stopOpacity="0.65" /><Stop offset="1" stopColor={accent} stopOpacity="0.05" /></LinearGradient></Defs>
          {themePreset === "cyberpunk" ? <G>
            <Rect x="12" y="24" width="174" height="164" rx="22" fill="url(#floatGlow)" opacity="0.52" />
            <Polygon points="26,148 70,42 112,122 150,58 178,154" fill={cyan} opacity="0.2" />
            <Circle cx="138" cy="78" r="26" fill="none" stroke={alert} strokeWidth="5" opacity="0.7" />
            <Path d="M142 53l-16 26 17 0-14 27" fill="none" stroke={alert} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <SvgText x="28" y="174" fill={neon} fontSize="10" fontWeight="900" fontFamily="monospace">NIGHT CITY // 2077</SvgText>
            <Ellipse cx="58" cy="190" rx="42" ry="18" fill="url(#floatGlow)" opacity="0.18" />
            <Polygon points="300,54 350,32 374,76 328,94" fill="url(#floatGlow)" opacity="0.22" />
            <Circle cx="350" cy="590" r="20" fill="none" stroke={cyan} strokeWidth="2" strokeDasharray="3 6" />
          </G> : null}
          {themePreset === "ugly" ? <G>
            <Path d="M8 32 Q72 2 140 38 T264 28 T382 54 L370 194 Q292 164 218 190 T74 174 L8 202Z" fill={alert} opacity="0.42" />
            <Rect x="26" y="54" width="142" height="82" rx="7" fill={neon} opacity="0.85" transform="rotate(-7 97 95)" />
            <SvgText x="42" y="103" fill={colors.background} fontSize="24" fontWeight="900" fontFamily="sans-serif" transform="rotate(-7 97 95)">UGLY</SvgText>
            <SvgText x="30" y="174" fill={neon} fontSize="12" fontWeight="900" fontFamily="sans-serif">CASH // STREET LEDGER</SvgText>
            <Circle cx="326" cy="204" r="15" fill={alert} opacity="0.24" /><Circle cx="350" cy="222" r="7" fill={neon} opacity="0.32" />
            <Path d="M36 760c18-30 35-30 52 0 18-30 35-30 52 0" fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" opacity="0.42" />
          </G> : null}
          {themePreset === "watchdogs" ? <G>
            <Rect x="10" y="24" width="370" height="164" rx="12" fill="url(#floatGlow)" opacity="0.4" stroke={neon} strokeWidth="3" />
            <Path d="M26 44h34M26 44v34M364 44h-34M364 44v34M26 168h34M26 168v-34M364 168h-34M364 168v-34" fill="none" stroke={alert} strokeWidth="4" />
            <Circle cx="195" cy="106" r="44" fill={colors.background} opacity="0.84" stroke={alert} strokeWidth="4" />
            <Circle cx="195" cy="106" r="13" fill={alert} /><Circle cx="195" cy="106" r="29" fill="none" stroke={cyan} strokeWidth="3" strokeDasharray="5 7" />
            <SvgText x="32" y="154" fill={neon} fontSize="10" fontFamily="monospace">CITY_NET // LIVE TRACE</SvgText>
            <Rect x="270" y="190" width="92" height="44" rx="5" fill="url(#floatGlow)" opacity="0.28" />
            <Circle cx="315" cy="212" r="9" fill="none" stroke={alert} strokeWidth="2" /><Circle cx="315" cy="212" r="3" fill={alert} />
          </G> : null}
          {themePreset === "synthwave" ? <G>
            <Circle cx="195" cy="112" r="92" fill="url(#floatGlow)" opacity="0.52" stroke={alert} strokeWidth="4" />
            {[0, 1, 2, 3, 4, 5].map((index) => <Line key={`hero-sun-${index}`} x1="106" y1={78 + index * 13} x2="284" y2={78 + index * 13} stroke={colors.background} strokeWidth="4" opacity="0.65" />)}
            <Path d="M0 218 L80 154 146 208 206 132 268 206 334 150 390 214V274H0Z" fill={accent} opacity="0.52" />
            <SvgText x="106" y="246" fill={alert} fontSize="12" fontWeight="900" fontFamily="monospace">SYNTHWAVE // 2088</SvgText>
            <Ellipse cx="72" cy="170" rx="35" ry="12" fill={accent} opacity="0.3" /><Ellipse cx="320" cy="380" rx="44" ry="16" fill={alert} opacity="0.2" />
          </G> : null}
          {themePreset === "matrix" ? <G>
            <Rect x="12" y="24" width="366" height="166" rx="10" fill={colors.background} opacity="0.9" stroke={neon} strokeWidth="3" />
            <SvgText x="30" y="56" fill={neon} fontSize="11" fontFamily="monospace">MATRIX // LOCAL VAULT</SvgText>
            {Array.from({ length: 7 }).map((_, index) => <SvgText key={`hero-code-${index}`} x={30 + (index % 2) * 184} y={82 + (index % 4) * 23} fill={index % 2 ? cyan : neon} fontSize="12" fontFamily="monospace">{index % 2 ? "0101 1100 0011" : "ACCESS_GRANTED"}</SvgText>)}
            <Rect x="300" y="46" width="54" height="54" fill={neon} opacity="0.22" /><Path d="M312 74l10 10 20-27" fill="none" stroke={neon} strokeWidth="5" />
            <Rect x="22" y="214" width="118" height="54" fill="url(#floatGlow)" opacity="0.18" /><Rect x="246" y="548" width="120" height="68" fill="url(#floatGlow)" opacity="0.2" />
          </G> : null}
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [opacity * 0.7, opacity] }), transform: [{ translateY: pulse.interpolate({ inputRange: [0, 1], outputRange: [0, -5] }) }] }] }>
          <Svg width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="sceneGradient" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor={neon} stopOpacity="0.7" /><Stop offset="0.55" stopColor={accent} stopOpacity="0.28" /><Stop offset="1" stopColor={alert} stopOpacity="0.08" /></LinearGradient>
            <LinearGradient id="panelGradient" x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={cyan} stopOpacity="0.22" /><Stop offset="1" stopColor={neon} stopOpacity="0.03" /></LinearGradient>
          </Defs>
          {themePreset === "watchdogs" ? <G opacity={0.9}>
            <Rect x="8" y="42" width="374" height="142" rx="16" fill="url(#panelGradient)" opacity="0.65" />
            <Rect x="18" y="70" width="150" height="92" fill="none" stroke={neon} strokeWidth="1.5" strokeDasharray="5 4" />
            <Line x1="18" y1="112" x2="168" y2="112" stroke={cyan} strokeWidth="1" /><Line x1="92" y1="70" x2="92" y2="162" stroke={cyan} strokeWidth="1" />
            <Circle cx="92" cy="112" r="18" fill="none" stroke={alert} strokeWidth="2" /><Circle cx="92" cy="112" r="4" fill={alert} />
            <SvgText x="28" y="90" fill={neon} fontSize="8" fontFamily="monospace">CITY_NET // NODE 07</SvgText>
            <Path d="M20 454h74l24-28h82l26 28h145" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="4 7" />
            <Path d="M16 516h358M16 544h358M16 572h358" stroke={cyan} strokeWidth="1" strokeDasharray="2 11" />
            <Rect x="230" y="360" width="132" height="86" fill="none" stroke={alert} strokeWidth="1" />
            <SvgText x="241" y="382" fill={alert} fontSize="8" fontFamily="monospace">CAM_04 // TRACE</SvgText>
            <Line x1="241" y1="398" x2="344" y2="398" stroke={neon} strokeWidth="2" /><Line x1="241" y1="412" x2="320" y2="412" stroke={cyan} strokeWidth="2" />
            <Path d="M36 664l38-55 38 55M112 664l38-82 38 82M190 664l38-46 38 46M268 664l38-102 38 102" fill="none" stroke={neon} strokeWidth="2" />
            <Polygon points="16,680 62,610 112,680 154,580 204,680 252,620 302,680 346,560 382,680" fill={cyan} opacity="0.12" />
            <SvgText x="22" y="700" fill={cyan} fontSize="9" fontFamily="monospace">{"// WATCH THE WATCHERS //"}</SvgText>
          </G> : null}
          {themePreset === "ugly" ? <G opacity={0.9}>
            <Path d="M0 174c42-24 58 28 98 0s61 25 104-2 64 26 104-3 58 17 84-2v100H0Z" fill={alert} opacity="0.08" />
            <Path d="M22 250 l30-28 31 28-31 28z" fill="none" stroke={neon} strokeWidth="4" transform="rotate(-8 52 250)" />
            <SvgText x="24" y="304" fill={alert} fontSize="18" fontWeight="900" fontFamily="sans-serif">CASH!</SvgText>
            <Path d="M248 330 l23-31 24 31-24 31z" fill="none" stroke={accent} strokeWidth="4" />
            <Line x1="22" y1="420" x2="168" y2="420" stroke={neon} strokeWidth="5" strokeDasharray="14 8" />
            <Path d="M25 470c18-26 32 22 49-4s29 24 48-5 31 19 51-8" fill="none" stroke={alert} strokeWidth="5" strokeLinecap="round" />
            <Polygon points="240,470 268,445 296,470 282,505 253,505" fill={neon} opacity="0.18" stroke={neon} strokeWidth="3" />
            <SvgText x="246" y="485" fill={neon} fontSize="11" fontWeight="900" fontFamily="sans-serif">$ALC</SvgText>
            <Circle cx="68" cy="610" r="28" fill="none" stroke={accent} strokeWidth="5" /><Path d="M40 610h56M68 582v56" stroke={accent} strokeWidth="4" />
            <SvgText x="112" y="620" fill={alert} fontSize="20" fontWeight="900" fontFamily="sans-serif">NO BANKS</SvgText>
            <Line x1="18" y1="676" x2="372" y2="676" stroke={neon} strokeWidth="6" strokeDasharray="22 12" />
            <Polygon points="14,744 78,690 130,734 188,676 242,731 310,684 378,742 378,844 14,844" fill="url(#sceneGradient)" opacity="0.24" />
          </G> : null}
          {themePreset === "synthwave" ? <G opacity={0.9}>
            <Circle cx="194" cy="214" r="78" fill="url(#sceneGradient)" opacity="0.3" stroke={alert} strokeWidth="2" />
            <Polygon points="0,470 76,370 136,450 198,340 260,450 326,360 390,470 390,844 0,844" fill={accent} opacity="0.14" />
            {[0, 1, 2, 3, 4].map((index) => <Line key={`sun-${index}`} x1="145" y1={186 + index * 12} x2="243" y2={186 + index * 12} stroke={alert} strokeWidth="2" />)}
            <Path d="M0 470 L390 470 M0 500 L390 500 M0 540 L390 540" stroke={accent} strokeWidth="1" opacity={0.8} />
          </G> : null}
          {themePreset === "matrix" ? <G opacity={0.78}>
            {[22, 54, 86, 118, 150, 182, 214, 246, 278, 310, 342, 374].map((x, index) => <Line key={`rain-${x}`} x1={x} y1={40 + (index % 4) * 18} x2={x} y2={310 + (index % 5) * 20} stroke={neon} strokeWidth={index % 3 === 0 ? 2 : 1} strokeDasharray="3 10" />)}
            <SvgText x="24" y="360" fill={neon} fontSize="9" fontFamily="monospace">01001100 45444747 01001111</SvgText>
            <Rect x="48" y="430" width="294" height="100" rx="8" fill="url(#panelGradient)" opacity="0.75" stroke={neon} strokeWidth="1" />
            <SvgText x="62" y="455" fill={neon} fontSize="8" fontFamily="monospace">ACCESS: LOCAL_LEDGER</SvgText>
            <SvgText x="62" y="478" fill={cyan} fontSize="8" fontFamily="monospace">STATUS: ENCRYPTED</SvgText>
            <SvgText x="62" y="501" fill={accent} fontSize="8" fontFamily="monospace">BALANCE: 000000.00</SvgText>
          </G> : null}
          {themePreset === "cyberpunk" ? <G opacity={0.95}>
            <Polygon points="0,844 0,690 36,650 66,680 94,590 128,640 162,548 198,620 230,510 266,600 300,540 334,620 362,570 390,610 390,844" fill="url(#sceneGradient)" opacity="0.35" />
            <Rect x="18" y="386" width="174" height="96" rx="12" fill="url(#panelGradient)" opacity="0.68" />
            <Circle cx="304" cy="382" r="52" fill={accent} opacity="0.08" stroke={cyan} strokeWidth="2" />
            <Path d="M0 650h390M0 682h390M0 720h390M0 764h390" stroke={accent} strokeWidth="1" opacity={0.8} />
            <Path d="M0 844L84 650 164 844M98 844L202 610 298 844M214 844L318 650 390 844" fill="none" stroke={neon} strokeWidth="2" />
            <Polygon points="24,620 48,592 72,620" fill={cyan} opacity="0.35" /><Polygon points="315,620 340,575 365,620" fill={alert} opacity="0.3" />
            <SvgText x="20" y="586" fill={neon} fontSize="9" fontFamily="monospace">NIGHT_CITY // LOCAL_LEDGER</SvgText>
            <SvgText x="242" y="748" fill={alert} fontSize="8" fontFamily="monospace">NEON // TRUST // CASH</SvgText>
          </G> : null}
          {/* Base de bóveda y HUD: exclusiva de Tokyo Cyberpunk */}
          <G opacity={themePreset === "cyberpunk" ? 1 : 0}>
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
          <SvgText x="18" y="814" fill={neon} fontSize="8" fontFamily="monospace" letterSpacing="1.5">{"// MONEY IS CODE // TRUST LOCAL //"}</SvgText>
          </G>
        </Svg>
      </Animated.View>
    </View>
  );
}
