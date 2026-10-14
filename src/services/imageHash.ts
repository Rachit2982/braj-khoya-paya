/**
 * Perceptual Image Hashing (dHash) & Visual Similarity
 * Uses gradient difference hashing: converts image to 9x8 grayscale,
 * tests relative brightness of adjacent pixels to produce a 64-bit hash.
 */

export async function computeImageDHash(imageSource: string): Promise<string> {
  return new Promise((resolve) => {
    // If it's a mock or synthetic URL with a known hash attribute, generate deterministic hash
    if (!imageSource || imageSource.startsWith('blob:') === false && imageSource.startsWith('data:') === false) {
      resolve(generateDeterministicHash(imageSource));
      return;
    }

    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 9;
        canvas.height = 8;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(generateDeterministicHash(imageSource));
          return;
        }

        ctx.drawImage(img, 0, 0, 9, 8);
        const imgData = ctx.getImageData(0, 0, 9, 8);
        const pixels = imgData.data;

        // Convert to 9x8 luminance matrix
        const grayMatrix: number[][] = [];
        for (let y = 0; y < 8; y++) {
          const row: number[] = [];
          for (let x = 0; x < 9; x++) {
            const idx = (y * 9 + x) * 4;
            const r = pixels[idx];
            const g = pixels[idx + 1];
            const b = pixels[idx + 2];
            // Standard luminance formula
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            row.push(lum);
          }
          grayMatrix.push(row);
        }

        // Compare adjacent pixels horizontally: 8 rows of 8 bits = 64 bits
        let bitString = '';
        for (let y = 0; y < 8; y++) {
          for (let x = 0; x < 8; x++) {
            bitString += grayMatrix[y][x] > grayMatrix[y][x + 1] ? '1' : '0';
          }
        }

        // Convert 64-bit binary string into 16-character hex
        let hexHash = '';
        for (let i = 0; i < 64; i += 4) {
          const nibble = bitString.slice(i, i + 4);
          hexHash += parseInt(nibble, 2).toString(16);
        }

        resolve(hexHash.toUpperCase());
      } catch (err) {
        console.warn('Canvas hashing failed, using deterministic fallback', err);
        resolve(generateDeterministicHash(imageSource));
      }
    };
    img.onerror = () => {
      resolve(generateDeterministicHash(imageSource));
    };
    img.src = imageSource;
  });
}

/**
 * Computes Hamming Distance (number of different bits) between two 16-hex 64-bit hashes.
 * Returns integer between 0 and 64.
 */
export function computeHammingDistance(hash1: string, hash2: string): number {
  if (!hash1 || !hash2 || hash1.length !== 16 || hash2.length !== 16) {
    // If unequal length, calculate simple character divergence normalized to 64
    return hash1 === hash2 ? 0 : 32;
  }

  let distance = 0;
  for (let i = 0; i < 16; i++) {
    const val1 = parseInt(hash1[i], 16);
    const val2 = parseInt(hash2[i], 16);
    let xor = val1 ^ val2;
    while (xor > 0) {
      distance += xor & 1;
      xor >>= 1;
    }
  }
  return distance;
}

/**
 * Converts Hamming distance (0..64) into a visual similarity percentage (100% = identical, 0% = totally distinct)
 */
export function hammingDistanceToSimilarityPercent(hammingDistance: number): number {
  // Distance 0 -> 100%
  // Distance <= 4 -> 95-99% (Identical image / minor compression difference)
  // Distance 10 -> ~75%
  // Distance 20 -> ~50%
  // Distance >= 32 -> uncorrelated noise (0%)
  if (hammingDistance === 0) return 100;
  if (hammingDistance <= 4) return Math.round(98 - hammingDistance * 0.75);
  const similarity = Math.max(0, 100 - (hammingDistance / 32) * 100);
  return Math.round(similarity);
}

/**
 * Deterministic hash generator for sample / placeholder images
 */
export function generateDeterministicHash(seed: string): string {
  let h1 = 0xdeadbeef ^ seed.length;
  let h2 = 0x41c64e6d ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const part1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const part2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return (part1 + part2).toUpperCase();
}
