import AsyncStorage from "@react-native-async-storage/async-storage";

import { IS_DEMO } from "@/constants/demo";
import { demoStorage } from "@/services/demo/demoStorage";

/** AsyncStorage asli, kecuali mode demo: data hanya di memori dan hilang saat halaman dimuat ulang. */
const storage: typeof AsyncStorage = IS_DEMO ? (demoStorage as unknown as typeof AsyncStorage) : AsyncStorage;

export default storage;
