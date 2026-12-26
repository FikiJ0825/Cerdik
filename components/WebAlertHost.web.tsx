import { useSyncExternalStore } from "react";
import { Modal, Text, View } from "react-native";

import CerdikButton from "@/components/ui/CerdikButton";
import { CERDIK_COLORS } from "@/constants/colors";
import { getCurrentWebAlert, resolveWebAlert, subscribeWebAlerts } from "@/utils/alert.web";

export default function WebAlertHost() {
  const current = useSyncExternalStore(subscribeWebAlerts, getCurrentWebAlert, getCurrentWebAlert);
  if (!current) return null;

  const cancelButton = current.buttons.find((button) => button.style === "cancel");
  const dismiss = () => resolveWebAlert(current.id, cancelButton);

  return (
    <Modal key={current.id} visible transparent animationType="fade" onRequestClose={dismiss}>
      <View
        style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.35)", alignItems: "center", justifyContent: "center", padding: 24 }}
      >
        <View
          accessibilityRole="alert"
          style={{ width: "100%", maxWidth: 360, borderRadius: 16, backgroundColor: CERDIK_COLORS.card, padding: 20 }}
        >
          <Text style={{ fontSize: 18, fontWeight: "700", color: CERDIK_COLORS.textPrimary }}>{current.title}</Text>
          {current.message ? (
            <Text style={{ marginTop: 8, lineHeight: 20, color: CERDIK_COLORS.textSecondary }}>{current.message}</Text>
          ) : null}
          <View style={{ flexDirection: "row", gap: 10, marginTop: 20 }}>
            {current.buttons.map((button, index) => (
              <View key={`${index}-${button.text}`} style={{ flex: 1 }}>
                <CerdikButton
                  title={button.text ?? "OK"}
                  variant={button.style === "cancel" ? "secondary" : button.style === "destructive" ? "danger" : "primary"}
                  onPress={() => resolveWebAlert(current.id, button)}
                />
              </View>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}
