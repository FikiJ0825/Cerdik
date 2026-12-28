import { useEffect, useState } from "react";
import { AppState } from "react-native";

import { toLocalDateString } from "@/utils/date";

/** Tanggal hari ini (`YYYY-MM-DD` lokal); ikut berganti saat app dibuka lagi di hari yang berbeda. */
export const useToday = (): string => {
  const [today, setToday] = useState(() => toLocalDateString(new Date()));

  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") setToday(toLocalDateString(new Date()));
    });
    return () => sub.remove();
  }, []);

  return today;
};
