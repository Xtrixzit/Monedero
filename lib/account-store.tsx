import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Platform } from "react-native";

type Profile = { name: string; email: string };
type AccountContextValue = { profile: Profile | null; hasPin: boolean; isUnlocked: boolean; ready: boolean; createAccount: (profile: Profile, pin?: string) => Promise<void>; updateProfile: (profile: Profile) => Promise<void>; setPin: (pin: string) => Promise<void>; unlock: (pin: string) => Promise<boolean>; lock: () => void; logout: () => Promise<void> };
const AccountContext = createContext<AccountContextValue | null>(null);
const PROFILE_KEY = "alcancia-movil.profile.v1";
const WEB_PIN_KEY = "alcancia-movil.pin.v1";
const NATIVE_PIN_KEY = "alcancia-movil.pin.secure.v1";

async function readPin() { if (Platform.OS === "web") return AsyncStorage.getItem(WEB_PIN_KEY); return SecureStore.getItemAsync(NATIVE_PIN_KEY); }
async function savePin(pin: string) { if (Platform.OS === "web") return AsyncStorage.setItem(WEB_PIN_KEY, pin); return SecureStore.setItemAsync(NATIVE_PIN_KEY, pin, { requireAuthentication: false }); }
async function deletePin() { if (Platform.OS === "web") return AsyncStorage.removeItem(WEB_PIN_KEY); return SecureStore.deleteItemAsync(NATIVE_PIN_KEY); }

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [hasPin, setHasPin] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [ready, setReady] = useState(false);
  useEffect(() => { Promise.all([AsyncStorage.getItem(PROFILE_KEY), readPin()]).then(([rawProfile, pin]) => { if (rawProfile) setProfile(JSON.parse(rawProfile)); setHasPin(Boolean(pin)); setIsUnlocked(!pin); setReady(true); }).catch(() => setReady(true)); }, []);
  const createAccount = async (nextProfile: Profile, pin?: string) => { const clean = { name: nextProfile.name.trim(), email: nextProfile.email.trim() }; setProfile(clean); await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(clean)); if (pin) { await savePin(pin); setHasPin(true); setIsUnlocked(true); } };
  const updateProfile = async (nextProfile: Profile) => { const clean = { name: nextProfile.name.trim(), email: nextProfile.email.trim() }; setProfile(clean); await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(clean)); };
  const setPin = async (pin: string) => { await savePin(pin); setHasPin(true); setIsUnlocked(true); };
  const unlock = async (pin: string) => { const stored = await readPin(); const valid = Boolean(stored && stored === pin); if (valid) setIsUnlocked(true); return valid; };
  const lock = () => setIsUnlocked(false);
  const logout = async () => { await deletePin(); await AsyncStorage.removeItem(PROFILE_KEY); setProfile(null); setHasPin(false); setIsUnlocked(true); };
  const value = useMemo(() => ({ profile, hasPin, isUnlocked, ready, createAccount, updateProfile, setPin, unlock, lock, logout }), [profile, hasPin, isUnlocked, ready]);
  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export function useAccount() { const context = useContext(AccountContext); if (!context) throw new Error("useAccount must be used within AccountProvider"); return context; }
