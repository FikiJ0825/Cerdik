/* eslint-env node */
/** Build web demo ke folder dist. Env hanya berlaku untuk proses ini, tidak mengubah .env. */
const { execSync } = require("child_process");
const path = require("path");

const root = path.join(__dirname, "..");
const env = {
  ...process.env,
  EXPO_PUBLIC_DEMO: "true",
  // Dikosongkan supaya alamat dan key Supabase dari .env tidak ikut masuk ke bundle demo.
  EXPO_PUBLIC_SUPABASE_URL: "",
  EXPO_PUBLIC_SUPABASE_ANON_KEY: "",
  EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "",
};

const run = (command) => execSync(command, { cwd: root, env, stdio: "inherit" });

run("npx expo export -p web --clear");
run("node scripts/siapkan-web.js");
