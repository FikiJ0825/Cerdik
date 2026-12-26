import { Text, View } from "react-native";

import { CERDIK_COLORS } from "@/constants/colors";
import { IS_DEMO } from "@/constants/demo";

/** Pemberitahuan fitur yang dimatikan di demo. Tidak tampil sama sekali di app asli. */
export default function DemoNotice({ message }: { message: string }) {
  if (!IS_DEMO) return null;

  return (
    <View
      style={{
        marginBottom: 16,
        padding: 14,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: CERDIK_COLORS.warning,
        backgroundColor: CERDIK_COLORS.surfaceWarning,
      }}
    >
      <Text style={{ fontSize: 13, lineHeight: 20, color: CERDIK_COLORS.textPrimary }}>{message}</Text>
    </View>
  );
}
