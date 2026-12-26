import { Text, View } from "react-native";

import CerdikButton from "@/components/ui/CerdikButton";
import { CERDIK_COLORS } from "@/constants/colors";

export default function DemoLoginSection({ onPress }: { onPress: () => void }) {
  return (
    <View>
      <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 16 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: CERDIK_COLORS.border }} />
        <Text style={{ marginHorizontal: 12, fontSize: 12, color: CERDIK_COLORS.textSecondary }}>atau</Text>
        <View style={{ flex: 1, height: 1, backgroundColor: CERDIK_COLORS.border }} />
      </View>
      <CerdikButton title="Masuk sebagai Demo" onPress={onPress} variant="secondary" />
      <Text style={{ marginTop: 8, fontSize: 12, textAlign: "center", color: CERDIK_COLORS.textSecondary }}>
        Tanpa akun. Data hanya contoh.
      </Text>
    </View>
  );
}
