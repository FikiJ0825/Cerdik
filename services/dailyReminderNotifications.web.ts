import { DEMO_MESSAGES, IS_DEMO } from "@/constants/demo";

/** Web tidak mendukung pengingat harian. Versi ini tidak memuat expo-notifications sama sekali. */
export async function syncDailyRemindersFromSettings(): Promise<void> {}

export async function setDailyRemindersEnabled(_enabled: boolean): Promise<{ ok: boolean; reason?: string }> {
  return { ok: false, reason: IS_DEMO ? DEMO_MESSAGES.notifications : "Notifikasi belum tersedia di web." };
}
