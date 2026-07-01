/**
 * Generate 5 gallery images for Avliya website.
 */
import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT_DIR = "/home/z/my-project/public/images";

const STYLE =
  "warm Mediterranean light, soft golden hour, muted warm earthy palette of cream beige terracotta and olive green, fine film grain, professional architectural photography, shallow depth of field, high quality, detailed, no text, no watermark";

const GALLERY = [
  {
    filename: "gallery-1.png",
    size: "1344x768",
    prompt: `A weathered stone path through a perennial garden in early summer, soft focus foreground, landscape composition, ${STYLE}`,
  },
  {
    filename: "gallery-2.png",
    size: "768x1344",
    prompt: `An interior green wall of tropical plants and moss in a modern home, sunlight casting leaf shadows on plaster, vertical composition, ${STYLE}`,
  },
  {
    filename: "gallery-3.png",
    size: "768x1344",
    prompt: `A garden in autumn light with seed heads and fading perennials, soft amber tones, vertical composition, ${STYLE}`,
  },
  {
    filename: "gallery-4.png",
    size: "1344x768",
    prompt: `A detailed planting composition of ornamental grasses and late season perennials, layered texture, landscape composition, ${STYLE}`,
  },
  {
    filename: "gallery-5.png",
    size: "1440x768",
    prompt: `A grand Italian garden panorama — cypress allée, symmetrical parterre hedges, stone urns, gravel paths, golden Tuscan light, wide cinematic composition, ${STYLE}`,
  },
];

async function main() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  const zai = await ZAI.create();
  console.log(`Generating ${GALLERY.length} gallery images...`);

  for (const job of GALLERY) {
    const outPath = path.join(OUT_DIR, job.filename);
    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 50000) {
      console.log(`↻ skip: ${job.filename}`);
      continue;
    }
    try {
      console.log(`▶ ${job.filename} [${job.size}]`);
      const t0 = Date.now();
      const response = await zai.images.generations.create({
        prompt: job.prompt,
        size: job.size,
      });
      const buffer = Buffer.from(response.data[0].base64, "base64");
      fs.writeFileSync(outPath, buffer);
      console.log(
        `✓ ${job.filename} (${(buffer.length / 1024).toFixed(0)} KB, ${(
          (Date.now() - t0) / 1000
        ).toFixed(1)}s)`
      );
    } catch (err: any) {
      console.error(`✗ ${job.filename}: ${err.message}`);
    }
  }
  console.log("Gallery batch done.");
}

main().catch((e) => {
  console.error("Fatal:", e);
  process.exit(1);
});
