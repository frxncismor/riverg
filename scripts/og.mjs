// Genera public/og.jpg (1200×630) a partir de bokeh.webp. Uso: node scripts/og.mjs
import sharp from 'sharp';

await sharp('src/assets/photos/bokeh.webp')
  .resize(1200, 630, { fit: 'cover' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og.jpg');
console.log('public/og.jpg listo');
