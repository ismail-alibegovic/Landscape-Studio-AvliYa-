/**
 * Generate remaining 8 images for Avliya website.
 * Smaller batch to fit within shell timeouts.
 */
import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT_DIR = "/home/z/my-project/public/images";

const STYLE =
  "warm Mediterranean light, soft golden hour, muted warm earthy palette of cream beige terracotta and olive green, fine film grain, professional architectural photography, shallow depth of field, high quality, detailed, no text, no watermark";

const REMAINING = [
  {
    filename: "project-6.png",
    size: "768x1344",
    prompt: `A garden walk of climbing roses and wisteria over a steel pergola, underplanted with salvia and catmint, soft dappled afternoon light, weathered stone path, ${STYLE}`,
  },
  {
    filename: "service-1.png",
    size: "768x1344",
    prompt: `Mature woody specimen trees amelanchier and parrotia trained as living architecture in a designed garden, layered underplanting of perennials, soft morning backlight, vertical composition, ${STYLE}`,
  },
  {
    filename: "service-2.png",
    size: "1344x768",
    prompt: `A long perennial border in full summer bloom, salvia nepeta calamagrostis and miscanthus in layers, gravel path in foreground, warm afternoon light, landscape composition, ${STYLE}`,
  },
];

async function main() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  const zai = await ZAI.create();
  console.log(`Generating ${REMAINING.length} images (batch 1)...`);

  for (const job of REMAINING) {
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
  console.log("Batch 1 done.");
}

main().catch((e) => {
  console.error("Fatal:", e);
  process.exit(1);
});
