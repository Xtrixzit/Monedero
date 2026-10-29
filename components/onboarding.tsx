import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

const ONBOARDING_KEY = "alcancia-movil.onboarding.v1";

const STEPS = [
  {
    icon: "savings" as const,
    eyebrow: "BIENVENIDO A ALCANCÍA MÓVIL",
    title: "Empieza con una hoja en blanco.",
    body: "Tus valores empiezan en $0. Registra tus propios ingresos, gastos y límites para que el panel hable de tu vida real.",
    color: "#55DDD2",
  },
  {
    icon: "add-chart" as const,
    eyebrow: "PASO 1 · REGISTRA",
    title: "Cada movimiento cuenta.",
    body: "Añade ingresos y gastos con una categoría, fecha y descripción. También puedes importar tus movimientos desde un CSV.",
    color: "#72B8FF",
  },
  {
    icon: "track-changes" as const,
    eyebrow: "PASO 2 · DECIDE",
    title: "Ponle intención a tu dinero.",
    body: "Define límites mensuales por categoría y revisa cuánto te queda. Alcancía Móvil te avisa dónde conviene bajar el ritmo.",
    color: "#FFC857",
  },
];

export function Onboarding() {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    AsyncStorage.getItem(ONBOARDING_KEY).then((value) => {
      setVisible(value !== "done");
      setReady(true);
    }).catch(() => {
      setVisible(true);
      setReady(true);
    });
  }, []);

  const finish = () => {
    setVisible(false);
    AsyncStorage.setItem(ONBOARDING_KEY, "done").catch(() => undefined);
  };
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  if (!ready) return null;
  return (
    <Modal visible={visible} animationType="fade" onRequestClose={finish}>
      <View style={styles.screen}>
        <View style={styles.brandRow}><View style={styles.brandMark}><MaterialIcons name="savings" size={22} color="#09151C" /></View><Text style={styles.brandName}>Alcancía Móvil</Text></View>
        <Pressable onPress={finish} style={styles.skip}><Text style={styles.skipText}>Saltar tutorial</Text></Pressable>
        <View style={styles.content}>
          <View style={[styles.iconHalo, { borderColor: `${current.color}55`, backgroundColor: `${current.color}16` }]}><MaterialIcons name={current.icon} size={54} color={current.color} /></View>
          <Text style={[styles.eyebrow, { color: current.color }]}>{current.eyebrow}</Text>
          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.body}>{current.body}</Text>
        </View>
        <View style={styles.footer}>
          <View style={styles.dots}>{STEPS.map((item, index) => <View key={item.eyebrow} style={[styles.dot, { backgroundColor: index === step ? current.color : "#30364F" }, index === step && styles.activeDot]} />)}</View>
          <Pressable onPress={() => isLast ? finish() : setStep((value) => value + 1)} style={[styles.nextButton, { backgroundColor: current.color }]}><Text style={styles.nextText}>{isLast ? "Empezar a ahorrar" : "Continuar"}</Text><MaterialIcons name={isLast ? "check" : "arrow-forward"} size={18} color="#09151C" /></Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#09151C", paddingHorizontal: 24, paddingTop: 24, paddingBottom: 28 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  brandMark: { width: 34, height: 34, borderRadius: 11, alignItems: "center", justifyContent: "center", backgroundColor: "#55DDD2" },
  brandName: { color: "#F4F6FF", fontSize: 16, fontWeight: "900", letterSpacing: -0.3 },
  skip: { position: "absolute", right: 24, top: 31, paddingVertical: 8, paddingHorizontal: 5 },
  skipText: { color: "#8992B3", fontSize: 12, fontWeight: "700" },
  content: { flex: 1, justifyContent: "center", alignItems: "center", maxWidth: 520, alignSelf: "center" },
  iconHalo: { width: 128, height: 128, borderRadius: 40, borderWidth: 1, alignItems: "center", justifyContent: "center", marginBottom: 30 },
  eyebrow: { fontSize: 10, fontWeight: "900", letterSpacing: 1.5, textAlign: "center", marginBottom: 11 },
  title: { color: "#F4F6FF", fontSize: 31, fontWeight: "900", letterSpacing: -1, textAlign: "center", lineHeight: 36, maxWidth: 340 },
  body: { color: "#9AA3C0", fontSize: 15, lineHeight: 23, textAlign: "center", maxWidth: 340, marginTop: 15 },
  footer: { maxWidth: 520, width: "100%", alignSelf: "center" },
  dots: { flexDirection: "row", justifyContent: "center", gap: 6, marginBottom: 18 },
  dot: { width: 7, height: 7, borderRadius: 5 },
  activeDot: { width: 24 },
  nextButton: { minHeight: 52, borderRadius: 999, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  nextText: { color: "#09151C", fontSize: 14, fontWeight: "900" },
});
