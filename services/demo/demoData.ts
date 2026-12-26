import type { Goal } from "@/services/goalService";
import type { Transaction, TransactionType } from "@/services/transactionService";

/** Siswa fiktif, bukan data pengguna asli. */
export const DEMO_USER = {
  id: "demo-siswa",
  name: "Raka Pratama",
  email: "raka.demo@example.com",
  kelas: "XI",
  sekolah: "SMA Contoh Nusantara",
  phone: "6281200000000",
};

type SeedItem = { type: TransactionType; category: string; amount: number; note: string };

const pad2 = (n: number) => String(n).padStart(2, "0");

export const toLocalDateOnly = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

const out = (category: string, amount: number, note: string): SeedItem => ({ type: "expense", category, amount, note });
const income = (category: string, amount: number, note: string): SeedItem => ({ type: "income", category, amount, note });

const LUNCH = [
  ["Nasi ayam di kantin", 13000],
  ["Soto ayam", 12000],
  ["Mie ayam", 13000],
  ["Nasi goreng kantin", 14000],
  ["Gado-gado", 12000],
] as const;

const SNACK = [
  ["Es teh dan gorengan", 8000],
  ["Batagor depan sekolah", 10000],
  ["Es krim", 7000],
] as const;

/** Pola belanja harian yang tetap, supaya angka demo selalu konsisten. */
function itemsForDay(day: Date, monthsAgo: number): SeedItem[] {
  const date = day.getDate();
  const weekday = day.getDay();
  const items: SeedItem[] = [];

  if (date === 1) {
    items.push(income("Uang Saku", 900000, "Uang saku bulanan"));
    items.push(out("Menabung", 150000, "Sisihkan untuk laptop"));
  }
  if (date === 15) items.push(income("Kerja Sampingan", 150000, "Jualan stiker di kelas"));
  if (date === 16) items.push(out("Menabung", 75000, "Tabungan tengah bulan"));
  if (monthsAgo === 2 && date === 10) items.push(income("Beasiswa", 500000, "Beasiswa prestasi"));
  if (monthsAgo === 1 && date === 20) items.push(income("Hadiah", 200000, "Hadiah lomba cerdas cermat"));

  if (weekday >= 1 && weekday <= 5) {
    const [note, amount] = LUNCH[weekday - 1];
    items.push(out("Makan", amount, note));
    if (weekday % 2 === 1) items.push(out("Transportasi", 6000, "Angkot pulang sekolah"));
  }
  if (weekday % 2 === 0) {
    const [note, amount] = SNACK[weekday / 2 === 3 ? 0 : (weekday / 2) % SNACK.length];
    items.push(out("Jajan", amount, note));
  }

  if (date === 5) items.push(out("Pulsa", 35000, "Paket data bulanan"));
  if (date === 8) items.push(out("Buku", 45000, "Buku latihan soal"));
  if (date === 12) items.push(out("Hiburan", 40000, "Nonton bareng teman"));
  if (date === 18) items.push(out("Belanja", 60000, "Perlengkapan sekolah"));
  if (date === 22) items.push(out("Lainnya", 15000, "Iuran kelas"));

  return items;
}

/** Transaksi bulan ini dan dua bulan sebelumnya, dihitung dari `now`. */
export function buildDemoTransactions(now = new Date()): Transaction[] {
  const result: Transaction[] = [];

  for (let monthsAgo = 2; monthsAgo >= 0; monthsAgo -= 1) {
    const year = now.getFullYear();
    const month = now.getMonth() - monthsAgo;
    const lastDate = monthsAgo === 0 ? now.getDate() : new Date(year, month + 1, 0).getDate();

    for (let date = 1; date <= lastDate; date += 1) {
      const day = new Date(year, month, date);
      const isoDay = toLocalDateOnly(day);
      itemsForDay(day, monthsAgo).forEach((item, index) => {
        const recordedAt = new Date(year, month, date, 7 + index * 3).getTime();
        // Jam catat tidak boleh melewati waktu sekarang.
        const createdAt = new Date(Math.min(recordedAt, now.getTime() - (10 - index) * 1000));
        // ID tetap, supaya halaman ubah transaksi tetap bisa dimuat ulang.
        result.push({ id: `demo-${isoDay}-${index}`, ...item, date: isoDay, createdAt: createdAt.toISOString() });
      });
    }
  }

  return result;
}

export function buildDemoGoals(now = new Date()): Goal[] {
  const dayFromNow = (days: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, 12);

  return [
    {
      id: "demo-goal-sepatu",
      name: "Sepatu futsal",
      emoji: "👟",
      targetAmount: 450000,
      currentAmount: 315000,
      deadline: toLocalDateOnly(dayFromNow(45)),
      note: "Buat turnamen antar kelas",
      isCompleted: false,
      createdAt: dayFromNow(-60).toISOString(),
      completedAt: null,
    },
    {
      id: "demo-goal-laptop",
      name: "Laptop untuk kuliah",
      emoji: "💻",
      targetAmount: 6000000,
      currentAmount: 2450000,
      deadline: toLocalDateOnly(dayFromNow(240)),
      note: "Persiapan masuk kuliah tahun depan",
      isCompleted: false,
      createdAt: dayFromNow(-150).toISOString(),
      completedAt: null,
    },
    {
      id: "demo-goal-buku",
      name: "Buku persiapan UTBK",
      emoji: "📚",
      targetAmount: 300000,
      currentAmount: 300000,
      deadline: toLocalDateOnly(dayFromNow(-10)),
      note: null,
      isCompleted: true,
      createdAt: dayFromNow(-90).toISOString(),
      completedAt: dayFromNow(-20).toISOString(),
    },
  ];
}
