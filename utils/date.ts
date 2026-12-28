/** Tanggal `YYYY-MM-DD` menurut jam perangkat (bukan UTC seperti toISOString). */
export const toLocalDateString = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

/** Ubah input tanggal ke `YYYY-MM-DD` lokal. String yang sudah `YYYY-MM-DD` dibiarkan apa adanya. */
export const toDateOnly = (input: string | Date): string => {
  if (typeof input === "string" && /^\d{4}-\d{2}-\d{2}$/.test(input)) return input;
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) return String(input).slice(0, 10);
  return toLocalDateString(date);
};
