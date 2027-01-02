import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PBR_DIR = join(ROOT, 'public', 'assets', 'pbr');
const BASIS_SRC = join(ROOT, 'node_modules', 'three', 'examples', 'jsm', 'libs', 'basis');
const BASIS_DST = join(ROOT, 'public', 'assets', 'basis');

export const PBR_TEXTURES = [
  { stem: 'marble_diff', source: 'marble_diff.jpg', kind: 'diffuse' },
  { stem: 'marble_nor_gl', source: 'marble_nor_gl.jpg', kind: 'normal' },
  { stem: 'marble_rough', source: 'marble_rough.jpg', kind: 'roughness' },
  { stem: 'pebbles_diff', source: 'pebbles_diff.jpg', kind: 'diffuse' },
  { stem: 'pebbles_nor_gl', source: 'pebbles_nor_gl.jpg', kind: 'normal' },
  { stem: 'pebbles_rough', source: 'pebbles_rough.jpg', kind: 'roughness' },
  { stem: 'bark_nor_gl', source: 'bark_nor_gl.jpg', kind: 'normal' },
  { stem: 'bark_rough', source: 'bark_rough.jpg', kind: 'roughness' }
];

export const TIERS = [
  { name: 'desktop', size: 1024 },
  { name: 'mobile', size: 512 }
];

function findToktx() {
  const candidates = [
    process.env.TOKTX_BIN,
    'toktx',
    '/tmp/ktx-tools/bin/toktx'
  ].filter(Boolean);
  for (const bin of candidates) {
    const res = spawnSync(bin, ['--version'], { encoding: 'utf8' });
    if (res.status === 0) return bin;
  }
  throw new Error(
    'Could not find `toktx` (Khronos KTX-Software). Install KTX-Software or set TOKTX_BIN=/path/to/toktx.'
  );
}

function copyBasisTranscoder() {
  mkdirSync(BASIS_DST, { recursive: true });
  for (const file of ['basis_transcoder.js', 'basis_transcoder.wasm']) {
    const src = join(BASIS_SRC, file);
    if (!existsSync(src)) throw new Error(`Missing Three.js Basis transcoder file: ${src}`);
    copyFileSync(src, join(BASIS_DST, file));
  }
}

// Decode a Radiance RGBE (.hdr) buffer into { width, height, data: Float32Array(w * h * 3) }.
function decodeHdr(buf) {
  let pos = 0;
  function readLine() {
    let end = pos;
    while (end < buf.length && buf[end] !== 0x0a) end++;
    const line = buf.subarray(pos, end).toString('ascii').replace(/\r$/, '');
    pos = end + 1;
    return line;
  }

  const magic = readLine();
  if (!magic.startsWith('#?')) throw new Error(`Unsupported HDR magic: ${magic}`);
  while (pos < buf.length) {
    const line = readLine();
    if (line === '') break;
  }
  const dims = readLine();
  const match = /^-Y\s+(\d+)\s+\+X\s+(\d+)$/.exec(dims);
  if (!match) throw new Error(`Unsupported HDR resolution line: ${dims}`);
  const height = Number(match[1]);
  const width = Number(match[2]);

  const data = new Float32Array(width * height * 3);
  const scanline = new Uint8Array(width * 4);

  for (let y = 0; y < height; y++) {
    const b0 = buf[pos];
    const b1 = buf[pos + 1];
    const b2 = buf[pos + 2];
    const b3 = buf[pos + 3];
    const isNewRle = b0 === 2 && b1 === 2 && (b2 & 0x80) === 0 && ((b2 << 8) | b3) === width;

    if (isNewRle) {
      pos += 4;
      for (let ch = 0; ch < 4; ch++) {
        let x = 0;
        while (x < width) {
          const code = buf[pos++];
          if (code > 128) {
            const count = code - 128;
            const val = buf[pos++];
            for (let i = 0; i < count; i++) scanline[(x++) * 4 + ch] = val;
          } else {
            for (let i = 0; i < code; i++) scanline[(x++) * 4 + ch] = buf[pos++];
          }
        }
      }
    } else {
      scanline.set(buf.subarray(pos, pos + width * 4));
      pos += width * 4;
    }

    const rowOffset = y * width * 3;
    for (let x = 0; x < width; x++) {
      const e = scanline[x * 4 + 3];
      if (e > 0) {
        const scale = Math.pow(2, e - 128) / 256;
        data[rowOffset + x * 3] = (scanline[x * 4] + 0.5) * scale;
        data[rowOffset + x * 3 + 1] = (scanline[x * 4 + 1] + 0.5) * scale;
        data[rowOffset + x * 3 + 2] = (scanline[x * 4 + 2] + 0.5) * scale;
      }
    }
  }

  return { width, height, data };
}

function floatToRgbe(r, g, b, out, idx) {
  const maxVal = Math.max(r, g, b);
  if (maxVal < 1e-32) {
    out[idx] = out[idx + 1] = out[idx + 2] = out[idx + 3] = 0;
    return;
  }
  const exp = Math.floor(Math.log2(maxVal)) + 1;
  const scale = 256 / Math.pow(2, exp);
  out[idx] = Math.min(255, Math.max(0, Math.floor(r * scale)));
  out[idx + 1] = Math.min(255, Math.max(0, Math.floor(g * scale)));
  out[idx + 2] = Math.min(255, Math.max(0, Math.floor(b * scale)));
  out[idx + 3] = Math.min(255, Math.max(0, exp + 128));
}

function rleEncodeChannel(channel, width) {
  const out = [];
  let i = 0;
  while (i < width) {
    let runLen = 1;
    while (i + runLen < width && runLen < 127 && channel[i + runLen] === channel[i]) {
      runLen++;
    }
    if (runLen >= 4) {
      out.push(128 + runLen, channel[i]);
      i += runLen;
      continue;
    }
    const literalStart = i;
    let litLen = 0;
    while (i < width && litLen < 128) {
      let nextRun = 1;
      while (i + nextRun < width && nextRun < 4 && channel[i + nextRun] === channel[i]) {
        nextRun++;
      }
      if (nextRun >= 4 && litLen > 0) break;
      i++;
      litLen++;
    }
    out.push(litLen);
    for (let k = 0; k < litLen; k++) out.push(channel[literalStart + k]);
  }
  return out;
}

function encodeHdr(width, height, data) {
  const header = Buffer.from(
    `#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${height} +X ${width}\n`,
    'ascii'
  );
  const chunks = [header];
  const rgbe = new Uint8Array(width * 4);
  const chan = new Uint8Array(width);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * width * 3;
    for (let x = 0; x < width; x++) {
      floatToRgbe(
        data[rowOffset + x * 3],
        data[rowOffset + x * 3 + 1],
        data[rowOffset + x * 3 + 2],
        rgbe,
        x * 4
      );
    }
    const lineBytes = [2, 2, (width >> 8) & 0xff, width & 0xff];
    for (let ch = 0; ch < 4; ch++) {
      for (let x = 0; x < width; x++) chan[x] = rgbe[x * 4 + ch];
      lineBytes.push(...rleEncodeChannel(chan, width));
    }
    chunks.push(Buffer.from(lineBytes));
  }
  return Buffer.concat(chunks);
}

function downsampleHdr(srcPath, dstPath, dstWidth, dstHeight) {
  const { width, height, data } = decodeHdr(readFileSync(srcPath));
  const scaleX = width / dstWidth;
  const scaleY = height / dstHeight;
  const out = new Float32Array(dstWidth * dstHeight * 3);

  for (let y = 0; y < dstHeight; y++) {
    const y0 = Math.floor(y * scaleY);
    const y1 = Math.max(y0 + 1, Math.floor((y + 1) * scaleY));
    for (let x = 0; x < dstWidth; x++) {
      const x0 = Math.floor(x * scaleX);
      const x1 = Math.max(x0 + 1, Math.floor((x + 1) * scaleX));
      let r = 0, g = 0, b = 0, count = 0;
      for (let sy = y0; sy < y1; sy++) {
        for (let sx = x0; sx < x1; sx++) {
          const idx = (sy * width + sx) * 3;
          r += data[idx];
          g += data[idx + 1];
          b += data[idx + 2];
          count++;
        }
      }
      const dstIdx = (y * dstWidth + x) * 3;
      out[dstIdx] = r / count;
      out[dstIdx + 1] = g / count;
      out[dstIdx + 2] = b / count;
    }
  }

  writeFileSync(dstPath, encodeHdr(dstWidth, dstHeight, out));
}

function encodeKtx2(toktx, srcPath, dstPath, kind, size) {
  const args = [
    '--t2',
    '--genmipmap',
    '--lower_left_maps_to_s0t0',
    '--resize', `${size}x${size}`
  ];

  if (kind === 'normal') {
    args.push(
      '--encode', 'uastc',
      '--uastc_quality', '2',
      '--uastc_rdo_l', '0.75',
      '--zcmp', '18',
      '--assign_oetf', 'linear',
      '--normalize'
    );
  } else if (kind === 'diffuse') {
    args.push(
      '--encode', 'etc1s',
      '--clevel', '2',
      '--qlevel', '192',
      '--assign_oetf', 'srgb'
    );
  } else {
    args.push(
      '--encode', 'etc1s',
      '--clevel', '2',
      '--qlevel', '192',
      '--assign_oetf', 'linear'
    );
  }

  args.push(dstPath, srcPath);
  const res = spawnSync(toktx, args, { stdio: 'inherit' });
  if (res.status !== 0) {
    throw new Error(`toktx failed for ${srcPath} -> ${dstPath} (exit ${res.status})`);
  }
}

function formatMiB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`;
}

function main() {
  const toktx = findToktx();
  console.log(`Using toktx: ${toktx}`);

  console.log('1. Copying Basis transcoder files to public/assets/basis/...');
  copyBasisTranscoder();

  console.log('2. Downsampling serene_sky_2k.hdr -> serene_sky_512.hdr (512x256)...');
  const hdrSrc = join(PBR_DIR, 'serene_sky_2k.hdr');
  const hdrDst = join(PBR_DIR, 'serene_sky_512.hdr');
  downsampleHdr(hdrSrc, hdrDst, 512, 256);

  console.log('3. Encoding PBR KTX2 tiers...');
  for (const tier of TIERS) {
    const outDir = join(PBR_DIR, tier.name);
    mkdirSync(outDir, { recursive: true });
    for (const tex of PBR_TEXTURES) {
      const srcPath = join(PBR_DIR, tex.source);
      const dstPath = join(outDir, `${tex.stem}.ktx2`);
      console.log(`   [${tier.name} ${tier.size}x${tier.size}] ${tex.source} -> ${tier.name}/${tex.stem}.ktx2 (${tex.kind})`);
      encodeKtx2(toktx, srcPath, dstPath, tex.kind, tier.size);
    }
  }

  const basisBytes =
    statSync(join(BASIS_DST, 'basis_transcoder.js')).size +
    statSync(join(BASIS_DST, 'basis_transcoder.wasm')).size;
  const hdrBytes = statSync(hdrDst).size;
  const baselineBytes =
    statSync(hdrSrc).size +
    PBR_TEXTURES.reduce((sum, tex) => sum + statSync(join(PBR_DIR, tex.source)).size, 0);

  console.log('\nPayload summary:');
  console.log(`  Baseline (8x 2K JPG + 2K HDR): ${baselineBytes.toLocaleString()} B (${formatMiB(baselineBytes)})`);
  console.log(`  Basis transcoder (JS + WASM):  ${basisBytes.toLocaleString()} B (${formatMiB(basisBytes)})`);
  console.log(`  HDR sky (512x256):             ${hdrBytes.toLocaleString()} B (${formatMiB(hdrBytes)})`);

  for (const tier of TIERS) {
    const pbrBytes = PBR_TEXTURES.reduce(
      (sum, tex) => sum + statSync(join(PBR_DIR, tier.name, `${tex.stem}.ktx2`)).size,
      0
    );
    const total = pbrBytes + hdrBytes + basisBytes;
    const pct = (((baselineBytes - total) / baselineBytes) * 100).toFixed(1);
    console.log(
      `  ${tier.name} total (8x KTX2 + 512 HDR + Basis): ${total.toLocaleString()} B (${formatMiB(total)}, -${pct}%)`
    );
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
