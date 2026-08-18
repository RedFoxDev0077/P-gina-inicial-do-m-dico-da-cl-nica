/**
 * Reproducible image pipeline.
 * Source files live in assets-src/ (downloaded from the reference site).
 * Output: public/images/*.webp at the exact widths each breakpoint needs,
 * so the browser never downloads more pixels than it paints.
 */
import { readdir, mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'assets-src'
const OUT = 'public/images'

/** width buckets per asset, matching the CSS layout at 1x and 2x */
const PLAN = [
  { file: 'hero.png', name: 'hero', widths: [320, 480, 640, 960], quality: 80 },
  { file: 'logo.webp', name: 'logo', widths: [88, 176], quality: 85 },
  { file: 'icon1.png', name: 'icon-appointment', widths: [180, 360], quality: 82 },
  { file: 'icon2.png', name: 'icon-prescription', widths: [180, 360], quality: 82 },
  { file: 'icon3.png', name: 'icon-followup', widths: [180, 360], quality: 82 },
  { file: 'google-reviews.webp', name: 'google-reviews', widths: [400, 797], quality: 82 },
  { file: 'video-poster.jpg', name: 'video-poster', widths: [480, 768, 1120], quality: 76 },
]

await mkdir(OUT, { recursive: true })

for (const asset of PLAN) {
  const input = path.join(SRC, asset.file)
  for (const width of asset.widths) {
    const out = path.join(OUT, `${asset.name}-${width}.webp`)
    const info = await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: asset.quality, effort: 6 })
      .toFile(out)
    console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)}kB`)
  }
}

console.log('\nfiles in', OUT, (await readdir(OUT)).length)
