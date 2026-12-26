import { createElement } from "react";

type WebDateInputProps = {
  value: Date;
  onChange: (date: Date) => void;
  label: string;
};

const pad2 = (n: number) => String(n).padStart(2, "0");

/**
 * DateTimePicker tidak mendukung web. Input tanggal browser diletakkan transparan di atas
 * kolom tanggal yang sudah ada, jadi tampilannya tidak berubah.
 */
export default function WebDateInput({ value, onChange, label }: WebDateInputProps) {
  return createElement("input", {
    type: "date",
    "aria-label": label,
    value: `${value.getFullYear()}-${pad2(value.getMonth() + 1)}-${pad2(value.getDate())}`,
    onChange: (event: { target: { value: string } }) => {
      // Jam 12 siang supaya tanggal tidak bergeser saat diubah ke UTC.
      if (event.target.value) onChange(new Date(`${event.target.value}T12:00:00`));
    },
    onClick: (event: { stopPropagation: () => void; currentTarget: { showPicker?: () => void } }) => {
      event.stopPropagation();
      try {
        event.currentTarget.showPicker?.();
      } catch {
        // browser lama: pemilih tanggal tetap terbuka lewat klik biasa
      }
    },
    style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", border: 0 },
  });
}
