/**
 * Converts studio-white JPEG product cup photos into clean, anti-aliased
 * transparent alpha PNG object URLs via exterior flood-fill + edge de-fringing
 * + translucent dome-lid glass pass. Cached in memory per image path.
 */

const cutoutCache = new Map<string, string>();
const inFlightCache = new Map<string, Promise<string>>();

function isExteriorBackgroundPixel(r: number, g: number, b: number): boolean {
  const min = Math.min(r, g, b);
  const max = Math.max(r, g, b);
  const chroma = max - min;
  return min > 218 && chroma < 24;
}

export async function getAlphaCutoutUrl(src: string): Promise<string> {
  const cached = cutoutCache.get(src);
  if (cached) return cached;

  const existingPromise = inFlightCache.get(src);
  if (existingPromise) return existingPromise;

  const task = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const maxH = 680;
        const scale = img.naturalHeight > maxH ? maxH / img.naturalHeight : 1;
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const total = w * h;

        const visited = new Uint8Array(total);
        const isExterior = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const trySeed = (idx: number) => {
          if (visited[idx]) return;
          visited[idx] = 1;
          const p = idx * 4;
          if (isExteriorBackgroundPixel(data[p], data[p + 1], data[p + 2])) {
            isExterior[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          trySeed(x);
          trySeed((h - 1) * w + x);
        }
        for (let y = 0; y < h; y++) {
          trySeed(y * w);
          trySeed(y * w + (w - 1));
        }

        while (head < tail) {
          const idx = queue[head++];
          const x = idx % w;
          const y = (idx - x) / w;

          if (x > 0) trySeed(idx - 1);
          if (x < w - 1) trySeed(idx + 1);
          if (y > 0) trySeed(idx - w);
          if (y < h - 1) trySeed(idx + w);
        }

        for (let i = 0; i < total; i++) {
          const p = i * 4;
          if (isExterior[i]) {
            data[p + 3] = 0;
            continue;
          }

          const x = i % w;
          const y = (i - x) / w;

          if (y > h * 0.885) {
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            const chroma = Math.max(r, g, b) - Math.min(r, g, b);
            const lum = (r + g + b) / 3;
            if (chroma < 16 && lum > 175) {
              data[p + 3] = 0;
              continue;
            }
          }

          let extNeighbors = 0;
          if (x > 0 && isExterior[i - 1]) extNeighbors++;
          if (x < w - 1 && isExterior[i + 1]) extNeighbors++;
          if (y > 0 && isExterior[i - w]) extNeighbors++;
          if (y < h - 1 && isExterior[i + w]) extNeighbors++;

          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const minC = Math.min(r, g, b);
          const chroma = Math.max(r, g, b) - minC;

          if (extNeighbors > 0 && minC > 165 && chroma < 38) {
            const lumFactor = Math.max(0, Math.min(1, (230 - minC) / 72));
            data[p + 3] = Math.round(lumFactor * 180);
          }

          if (y >= h * 0.2 && y <= h * 0.4 && minC > 228 && chroma < 14) {
            const whiteness = (minC - 228) / 27;
            const newAlpha = Math.round(255 * (1 - whiteness * 0.82));
            data[p + 3] = Math.min(data[p + 3], Math.max(28, newAlpha));
          }
        }

        ctx.putImageData(imageData, 0, 0);
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              cutoutCache.set(src, url);
              resolve(url);
            } else {
              resolve(src);
            }
          },
          'image/png'
        );
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });

  inFlightCache.set(src, task);
  return task;
}

export function preloadFlavourCutouts(paths: string[]): void {
  paths.forEach((p, i) => {
    window.setTimeout(() => {
      void getAlphaCutoutUrl(p);
    }, (i + 1) * 90);
  });
}
