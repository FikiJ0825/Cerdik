import { resetDemoData } from "./demoBackend";

const SESSION_KEY = "cerdik-demo-aktif";

/** Per tab: refresh tetap di dalam app, sedangkan link yang baru dibuka selalu mulai dari halaman login. */
const tabStorage = () => {
  try {
    return typeof window === "undefined" ? undefined : window.sessionStorage;
  } catch {
    return undefined;
  }
};

let active = tabStorage()?.getItem(SESSION_KEY) === "1";

export const isDemoSessionActive = () => active;

export const startDemoSession = () => {
  resetDemoData();
  active = true;
  tabStorage()?.setItem(SESSION_KEY, "1");
};

export const endDemoSession = () => {
  resetDemoData();
  active = false;
  tabStorage()?.removeItem(SESSION_KEY);
};
