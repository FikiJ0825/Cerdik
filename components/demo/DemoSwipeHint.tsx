import { Text } from "react-native";

import { CERDIK_COLORS } from "@/constants/colors";
import { IS_DEMO } from "@/constants/demo";

export default function DemoSwipeHint() {
  if (!IS_DEMO) return null;
  return (
    <Text style={{ marginBottom: 10, fontSize: 12, color: CERDIK_COLORS.textSecondary }}>
      Klik atau geser transaksi untuk mengubah atau menghapus.
    </Text>
  );
}
