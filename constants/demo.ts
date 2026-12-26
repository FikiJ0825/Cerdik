/** Mode demo (portofolio web). Hanya aktif jika build dijalankan dengan EXPO_PUBLIC_DEMO=true. */
export const IS_DEMO = process.env.EXPO_PUBLIC_DEMO === "true";

/** Lebar maksimal app di layar lebar saat mode demo. */
export const DEMO_FRAME_WIDTH = 480;

export const DEMO_MESSAGES = {
  login: 'Ini versi demo, login akun dimatikan. Pakai tombol "Masuk sebagai Demo" di bawah.',
  register: "Ini versi demo, pendaftaran akun dimatikan. Kembali ke halaman login lalu pakai tombol \"Masuk sebagai Demo\".",
  verifyEmail: "Ini versi demo, verifikasi email dimatikan dan tidak ada email yang dikirim.",
  accounts: "Ini versi demo, ganti akun dan tambah akun dimatikan.",
  notifications: "Ini versi demo, notifikasi harian dimatikan.",
} as const;
