import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

// Runs out of process because the provider's byte-bound projection is synchronous.
const require = createRequire(process.env.APMATH_NODE_MODULES
  ? path.join(process.env.APMATH_NODE_MODULES, '..', 'package.json') : import.meta.url);
const sharp = require('sharp');
const svg = fs.readFileSync(0);
function checkStandalone(text, allowPanels) {
  const fail = () => { throw new Error('SVG_NATIVE_STANDALONE_REQUIRED'); };
  if (!/<svg\b/i.test(text) || /<!ENTITY|<!DOCTYPE|<script\b|<foreignObject\b/i.test(text)) fail();
  // Only the engine's one-level, byte-bound image panels may embed SVG.
  // Inspect each panel under the same standalone rules before rendering the original bytes.
  if (allowPanels && /^\s*<svg\b[^>]* data-composite="composite-panels-v1"/u.test(text)) {
    text = text.replace(/<image id="p(\d+)-panel" data-panel="\1" data-panel-svg-sha="sha256:([a-f0-9]{64})" x="[\d.]+" y="[\d.]+" width="[\d.]+" height="[\d.]+" href="data:image\/svg\+xml;base64,([A-Za-z0-9+/]+=*)"\s*\/>/gu,
      (_, id, digest, encoded) => {
        const bytes = Buffer.from(encoded, 'base64');
        if (bytes.toString('base64') !== encoded || createHash('sha256').update(bytes).digest('hex') !== digest) fail();
        const panel = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
        if (!/^\s*<svg\b/u.test(panel) || /\0|&#|@import|\son\w+\s*=/iu.test(panel)) fail();
        checkStandalone(panel, false);
        return '';
      });
  }
  if (/(?:href\s*=\s*["'](?!#)|url\(\s*["']?(?!#))/i.test(text)) fail();
}
checkStandalone(svg.toString('utf8'), true);
const png = await sharp(svg, { density: 144, limitInputPixels: 40_000_000 }).png().toBuffer();
process.stdout.write(png);
