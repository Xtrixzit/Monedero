import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

const ALERTS_KEY = "alcancia-movil.alerts.v1";

if (Platform.OS !== "web") {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({ shouldShowAlert: true, shouldPlaySound: false, shouldSetBadge: false, shouldShowBanner: true, shouldShowList: true }),
  });
}

export async function getLocalAlertsEnabled() {
  return (await AsyncStorage.getItem(ALERTS_KEY)) === "on";
}

export async function setLocalAlertsEnabled(enabled: boolean) {
  await AsyncStorage.setItem(ALERTS_KEY, enabled ? "on" : "off");
}

export async function enableLocalAlerts() {
  if (Platform.OS === "web") return false;
  const permission = await Notifications.requestPermissionsAsync();
  const granted = permission.granted || permission.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
  if (granted) await setLocalAlertsEnabled(true);
  return granted;
}

export async function disableLocalAlerts() {
  await setLocalAlertsEnabled(false);
}

export async function notifyIfOverBudget(category: string, spent: number, limit: number) {
  if (Platform.OS === "web" || limit <= 0 || spent < limit || !(await getLocalAlertsEnabled())) return;
  await Notifications.scheduleNotificationAsync({
    content: { title: "Alcancía Móvil · Ojo con el límite", body: `${category} ya superó tu presupuesto mensual. Revisa el ritmo antes de cerrar el mes.` },
    trigger: null,
  }).catch(() => undefined);
}
