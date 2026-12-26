/* eslint-env node */
/**
 * Cloudflare Pages tidak mengunggah folder bernama node_modules, padahal Expo menaruh font dan
 * ikon di dist/assets/node_modules. Skrip ini mengganti nama semua folder itu (termasuk yang
 * bersarang) menjadi vendor, lalu memperbarui path-nya di file js, css, dan html.
 *
 * Pakai: node scripts/siapkan-web.js [folder-hasil-build]
 */
const fs = require("fs");
const path = require("path");

const distDir = path.resolve(process.argv[2] ?? path.join(__dirname, "..", "dist"));
const assetsDir = path.join(distDir, "assets");

const fail = (message) => {
  console.error(`siapkan-web: ${message}`);
  process.exit(1);
};

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

/** Ganti nama dari folder terdalam dulu, supaya path yang belum diproses tetap valid. */
let renamed = 0;
const renameNodeModules = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    renameNodeModules(full);
    if (entry.name !== "node_modules") continue;
    const target = path.join(dir, "vendor");
    if (fs.existsSync(target)) fail(`folder ${target} sudah ada, jadi ${full} tidak bisa diganti nama.`);
    fs.renameSync(full, target);
    renamed += 1;
  }
};

if (!fs.existsSync(path.join(distDir, "index.html"))) fail(`${distDir} bukan hasil "expo export -p web".`);
if (fs.existsSync(assetsDir)) renameNodeModules(assetsDir);

// Hanya path yang diawali assets/, jadi teks lain yang kebetulan memuat node_modules tidak tersentuh.
const ASSET_PATH = /assets\/[^"'`()\s\\]*node_modules[^"'`()\s\\]*/g;
let updatedPaths = 0;
for (const file of walk(distDir).filter((name) => /\.(js|css|html)$/.test(name))) {
  const before = fs.readFileSync(file, "utf8");
  const after = before.replace(ASSET_PATH, (match) => {
    updatedPaths += 1;
    return match.replace(/(^|\/)node_modules(?=\/|$)/g, "$1vendor");
  });
  if (after !== before) fs.writeFileSync(file, after);
}

if (renamed > 0 && updatedPaths === 0) fail("folder sudah diganti nama, tapi tidak ada path yang diperbarui.");
console.log(`siapkan-web: ${renamed} folder diganti nama, ${updatedPaths} path diperbarui.`);
