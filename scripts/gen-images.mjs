// Gera logos otimizadas a partir das logos originais da pasta pai
import sharp from "sharp";
import fs from "node:fs";
const S = "../";
fs.mkdirSync("public/img", { recursive: true });
await sharp(S + "logo_-reduzida.png").trim().resize({ width: 160 }).webp({ quality: 90 }).toFile("public/img/logo-mark.webp");
await sharp(S + "logo_-reduzida.png").trim().resize({ width: 160 }).png({ compressionLevel: 9 }).toFile("public/img/logo-mark.png");
await sharp(S + "logo_2.png").trim().resize({ width: 520 }).webp({ quality: 90 }).toFile("public/img/logo-full.webp");
await sharp(S + "logo_-reduzida.png").trim().resize(64, 64, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile("public/favicon.png");
await sharp(S + "logo_-reduzida.png").trim().resize(180, 180, { fit: "contain", background: "#0b1020" }).png().toFile("public/apple-touch-icon.png");
const mark = await sharp(S + "logo_-reduzida.png").trim().resize({ height: 300 }).png().toBuffer();
const svg = Buffer.from(`<svg width='1200' height='630' xmlns='http://www.w3.org/2000/svg'><defs><radialGradient id='a' cx='80%' cy='20%' r='70%'><stop offset='0' stop-color='#2563eb' stop-opacity='.55'/><stop offset='1' stop-color='#070b16' stop-opacity='0'/></radialGradient><radialGradient id='b' cx='10%' cy='100%' r='60%'><stop offset='0' stop-color='#f97316' stop-opacity='.35'/><stop offset='1' stop-color='#070b16' stop-opacity='0'/></radialGradient></defs><rect width='1200' height='630' fill='#070b16'/><rect width='1200' height='630' fill='url(#a)'/><rect width='1200' height='630' fill='url(#b)'/><text x='420' y='270' font-family='Arial' font-weight='bold' font-size='84' fill='#fff'>Ideas<tspan fill='#fb923c'>For</tspan></text><text x='424' y='340' font-family='Arial' font-size='34' fill='#cbd5e1'>Plataformas SaaS e software sob medida</text><text x='424' y='420' font-family='Arial' font-size='28' fill='#93c5fd'>NFS-e ONE  ·  iFlow  ·  Invest Pro</text></svg>`);
await sharp(svg).composite([{ input: mark, left: 90, top: 165 }]).png().toFile("public/og.png");
console.log("imagens geradas");
