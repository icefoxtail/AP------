// Compare against the package builder's output, never a normalized response.
// Local preview servers serve the original checkout, without Pages version stamps.
import { stampHtmlVersions, textDigest } from '../../../../tools/lib/stamp-html-versions.mjs';
import { PUBLIC_ASSETS } from "../../../../tools/ci/student-portal-public-release.mjs";

export function publishedLabBytes(htmlPath, bytes, readSource) {
  if (PUBLIC_ASSETS.some(asset => asset.sourcePath === htmlPath)) return bytes;
  if (!/^apmath\/playground\/next\/labs\/[^/]+\.html$/.test(htmlPath)) return bytes;
  const { text, refs } = stampHtmlVersions({
    htmlPath, text: bytes.toString('utf8'),
    hashOf(target) {
      if (!target.startsWith('apmath/playground/next/') || target.includes('\\'))
        throw Error('Unexpected lab dependency: ' + target);
      return textDigest(readSource(target).toString('utf8'));
    }
  });
  return refs.length ? Buffer.from(text) : bytes;
}
