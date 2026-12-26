import type { Goal } from "@/services/goalService";
import type { TransactionSummaryResult } from "@/services/transactionService";

const rupiah = (value: number) => `Rp ${new Intl.NumberFormat("id-ID").format(Math.round(value))}`;

type DemoAIContext = { summary: TransactionSummaryResult | null; carryOver: number; goals: Goal[] };

function buildAnswer(question: string, { summary, carryOver, goals }: DemoAIContext): string {
  const q = question.toLowerCase();
  const incomeTotal = summary?.totalIncome ?? 0;
  const expenseTotal = summary?.totalExpense ?? 0;
  const top = summary?.byCategory[0];
  const goal = goals.find((g) => !g.isCompleted);

  if (/boros|terbesar|pengeluaran/.test(q)) {
    if (!top) return "Belum ada pengeluaran bulan ini, jadi belum ada kategori yang boros.";
    return `Pengeluaran terbesarmu bulan ini ada di **${top.category}**, totalnya **${rupiah(top.total)}**. Coba kurangi sedikit demi sedikit, misalnya bawa bekal dua kali seminggu.`;
  }
  if (/hemat|tips/.test(q)) {
    return "Tiga langkah hemat untuk pelajar:\n\n1. **Sisihkan dulu** tabungan begitu uang saku masuk.\n2. **Bawa bekal** beberapa hari dalam seminggu.\n3. **Tunggu sehari** sebelum membeli barang yang tidak mendesak.";
  }
  if (/nabung|tabung|rencana|target|goal/.test(q)) {
    if (!goal) return "Buat satu target dulu di menu Target, lalu sisihkan minimal **20%** uang sakumu setiap bulan.";
    const remaining = Math.max(0, goal.targetAmount - goal.currentAmount);
    return `Target **${goal.name}** kurang **${rupiah(remaining)}** lagi. Kalau dibagi 8 minggu, kamu perlu menyisihkan sekitar **${rupiah(remaining / 8)}** per minggu.`;
  }
  if (/kondisi|keuangan|saldo/.test(q)) {
    const net = incomeTotal - expenseTotal;
    return `Bulan ini pemasukanmu **${rupiah(incomeTotal)}** dan pengeluaranmu **${rupiah(expenseTotal)}**, jadi ${net >= 0 ? "masih ada sisa" : "ada kekurangan"} **${rupiah(Math.abs(net))}**. Ditambah sisa bulan lalu, saldomu **${rupiah(carryOver + net)}**.`;
  }
  return "Di aplikasi aslinya, pertanyaan ini dijawab AI berdasarkan catatan keuanganmu. Di demo ini, coba tanya soal kondisi keuangan, tips hemat, rencana menabung, atau pengeluaran terboros.";
}

/** Jawaban siap pakai untuk demo, tanpa memanggil layanan AI. */
export async function getDemoAIReply(question: string, context: DemoAIContext): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return `**Jawaban contoh**\n${buildAnswer(question, context)}`;
}
