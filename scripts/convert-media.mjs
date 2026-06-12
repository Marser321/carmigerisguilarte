import sharp from 'sharp';

const jobs = [
  ['ChatGPT Image 10 jun 2026, 18_02_43.png', 'src/assets/generated/about-atmosphere-pen-v1.webp'],
  ['ChatGPT Image 10 jun 2026, 18_02_50.png', 'src/assets/generated/door-real-estate-facade-v1.webp'],
  ['ChatGPT Image 10 jun 2026, 18_02_57.png', 'src/assets/generated/door-seguros-family-v1.webp'],
  ['ChatGPT Image 10 jun 2026, 18_03_05.png', 'src/assets/generated/contigo-plus-corridor-v1.webp'],
  ['ChatGPT Image 10 jun 2026, 18_03_14.png', 'src/assets/generated/door-finanzas-glass-v1.webp'],
];

for (const [src, out] of jobs) {
  const info = await sharp(src)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(out);
  console.log(`${out} ${Math.round(info.size / 1024)}KB (${info.width}x${info.height})`);
}
