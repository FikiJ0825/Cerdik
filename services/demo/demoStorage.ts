import { DEMO_USER } from "./demoData";

/** Isi awal: pengaturan dan progres kuis siswa contoh (format sama dengan yang disimpan app). */
const createSeed = () =>
  new Map<string, string>([
    [`cerdik_settings_v1:${DEMO_USER.id}`, JSON.stringify({ dailyNotificationsEnabled: false, weeklyExpenseLimit: 250000 })],
    [`cerdik_kuis_skor:${DEMO_USER.id}`, "130"],
    [`cerdik_kuis_status:${DEMO_USER.id}`, JSON.stringify({ "1": true, "3": true, "8": true })],
  ]);

let memory = createSeed();

export const resetDemoStorage = () => {
  memory = createSeed();
};

/** Pengganti AsyncStorage di memori, sebatas method yang dipakai app. */
export const demoStorage = {
  getItem: async (key: string) => memory.get(key) ?? null,
  setItem: async (key: string, value: string) => {
    memory.set(key, value);
  },
  removeItem: async (key: string) => {
    memory.delete(key);
  },
  getAllKeys: async () => [...memory.keys()],
  multiSet: async (pairs: readonly (readonly [string, string])[]) => {
    pairs.forEach(([key, value]) => memory.set(key, value));
  },
  multiRemove: async (keys: readonly string[]) => {
    keys.forEach((key) => memory.delete(key));
  },
};
