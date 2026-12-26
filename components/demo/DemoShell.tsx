import { router, useSegments } from "expo-router";
import { type ReactNode, useEffect } from "react";
import { Platform, Text, View } from "react-native";

import { CERDIK_COLORS } from "@/constants/colors";
import { DEMO_FRAME_WIDTH } from "@/constants/demo";
import { useAuthStore } from "@/stores/useAuthStore";

/**
 * Bingkai layar lebar lewat CSS halaman. `transform` membuat body menjadi acuan elemen fixed,
 * jadi Modal (yang dipasang langsung di body) ikut berada di dalam bingkai.
 */
if (Platform.OS === "web" && typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    html { overflow: hidden; background: ${CERDIK_COLORS.muted}; }
    body { margin: 0; background: ${CERDIK_COLORS.background}; }
    @media (min-width: ${DEMO_FRAME_WIDTH + 1}px) {
      body { max-width: ${DEMO_FRAME_WIDTH}px; margin: 0 auto; transform: translateZ(0); box-shadow: 0 0 32px rgba(14, 82, 48, 0.14); }
    }
  `;
  document.head.appendChild(style);
}

/** Halaman yang boleh dibuka tanpa masuk demo. */
const PUBLIC_SEGMENTS = ["(auth)", "auth"];

export default function DemoShell({ children }: { children: ReactNode }) {
  const segments = useSegments() as string[];
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const user = useAuthStore((s) => s.user);
  const root = segments[0];
  const mustLogin = isHydrated && !user && root !== undefined && !PUBLIC_SEGMENTS.includes(root);

  useEffect(() => {
    if (mustLogin) router.replace("/(auth)/login");
  }, [mustLogin]);

  return (
    <View style={{ flex: 1, backgroundColor: CERDIK_COLORS.background }}>
      <View style={{ alignItems: "center", paddingVertical: 4, backgroundColor: CERDIK_COLORS.surfaceWarning }}>
        <Text style={{ fontSize: 11, fontWeight: "600", color: CERDIK_COLORS.textSecondary }}>Mode demo, data contoh</Text>
      </View>
      <View style={{ flex: 1 }}>{children}</View>
    </View>
  );
}
