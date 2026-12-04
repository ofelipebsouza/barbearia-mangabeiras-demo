// Gera os favicons PNG a partir dos SVGs da marca.
// Roda automaticamente antes do build (script "prebuild") — os PNGs são
// artefatos de build e não vão para o repositório.
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");

async function main() {
  // Tesoura laranja (favicon.svg) em 32 e 16 px
  await sharp(path.join(pub, "favicon.svg")).resize(32, 32).png().toFile(path.join(pub, "favicon-32x32.png"));
  await sharp(path.join(pub, "favicon.svg")).resize(16, 16).png().toFile(path.join(pub, "favicon-16x16.png"));

  // Logo tipográfica (560x120) — PNG com 1200 px de largura
  await sharp(path.join(pub, "logo.svg")).resize(1200).png().toFile(path.join(pub, "logo.png"));

  // Apple touch icon: favicon 180 px (já é quadrado, fundo laranja)
  await sharp(path.join(pub, "favicon.svg")).resize(180, 180).png().toFile(path.join(pub, "apple-touch-icon.png"));

  console.log("favicons gerados em public/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
