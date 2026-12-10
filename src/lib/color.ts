const FALLBACK_COLOR = "#FFD700";
const SAMPLE_SIZE = 64;

export const loadAverageColor = (imageUrl: string): Promise<string | null> =>
  new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return resolve(null);
      canvas.width = SAMPLE_SIZE;
      canvas.height = SAMPLE_SIZE;
      ctx.drawImage(img, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      try {
        const data = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE).data;
        let rSquareSum = 0;
        let gSquareSum = 0;
        let bSquareSum = 0;
        let count = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 127) continue;
          rSquareSum += data[i] * data[i];
          gSquareSum += data[i + 1] * data[i + 1];
          bSquareSum += data[i + 2] * data[i + 2];
          count++;
        }
        if (count === 0) return resolve(null);
        const r = Math.round(Math.sqrt(rSquareSum / count) * 0.75);
        const g = Math.round(Math.sqrt(gSquareSum / count) * 0.75);
        const b = Math.round(Math.sqrt(bSquareSum / count) * 0.75);
        resolve(`rgb(${r}, ${g}, ${b})`);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = imageUrl;
  });

export const getAverageColor = async (imageUrl: string): Promise<string> =>
  (await loadAverageColor(imageUrl)) ?? FALLBACK_COLOR;
