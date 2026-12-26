import type { AlertButton } from "react-native";

export type WebAlertRequest = { id: number; title: string; message?: string; buttons: AlertButton[] };

let queue: WebAlertRequest[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

const setQueue = (next: WebAlertRequest[]) => {
  queue = next;
  listeners.forEach((listener) => listener());
};

export const subscribeWebAlerts = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const getCurrentWebAlert = () => queue[0] ?? null;

/** Tutup dulu, baru jalankan aksi tombolnya, supaya aksi boleh membuka dialog berikutnya. */
export const resolveWebAlert = (id: number, button?: AlertButton) => {
  setQueue(queue.filter((item) => item.id !== id));
  button?.onPress?.();
};

/** Pengganti Alert.alert di web; ditampilkan oleh components/WebAlertHost.web.tsx. */
export const Alert = {
  alert(title: string, message?: string, buttons?: AlertButton[]) {
    setQueue([...queue, { id: nextId++, title, message, buttons: buttons?.length ? buttons : [{ text: "OK" }] }]);
  },
};
