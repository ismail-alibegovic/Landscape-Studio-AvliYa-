/**
 * Avliya Landscape Studio — AI Image Generation
 *
 * Generates a cohesive set of images for the website using a consistent
 * Italian/Mediterranean garden aesthetic.
 *
 * Output: /home/z/my-project/public/images/*.png
 */

import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT_DIR = "/home/z/my-project/public/images";

interface ImageJob {
  filename: string;
  prompt: string;
  size: string;
}

// Shared style suffix — gives every image a cohesive look
const STYLE =
  "warm Mediterranean light, soft golden hour, muted warm earthy palette of cream beige terracotta and olive green, fine film grain, professional architectural photography, shallow depth of field, high quality, detailed, no text, no watermark";

const JOBS: ImageJob[] = [
  // HERO — wide landscape, Italian cypress allée
  {
    filename: "hero.png",
    size: "1440x768",
    prompt: `A serene Italian Renaissance garden alley of tall slender cypress trees lining a gravel path, receding toward a distant stone farmhouse, golden Tuscan sunlight raking across the path, soft haze, lavender borders, symmetrical composition, cinematic wide angle, ${STYLE}`,
  },

  // PHILOSOPHY background — formal Italian garden (landscape)
  {
    filename: "philosophy-bg.png",
    size: "1344x768",
    prompt: `A formal Italian Renaissance garden with symmetrical clipped boxwood hedges, sculpted topiary, stone statues, gravel parterre, cypress trees in the distance, terracotta urns, ${STYLE}`,
  },

  // BOOKING background — Mediterranean terrace at dusk
  {
    filename: "booking-bg.png",
    size: "1344x768",
    prompt: `A Mediterranean garden terrace at dusk, weathered travertine stone paving, clusters of potted olive and lemon trees, climbing jasmine on a pergola, warm lantern light, distant cypress silhouettes against amber sky, ${STYLE}`,
  },

  // STUDIO INTRO — 4 portrait images (768x1344)
  {
    filename: "studio-1.png",
    size: "768x1344",
    prompt: `An architectural planting composition of ornamental grasses miscanthus and calamagrostis catching low afternoon sun, layered with perennial salvia and nepeta, blurred stone wall backdrop, vertical composition, ${STYLE}`,
  },
  {
    filename: "studio-2.png",
    size: "768x1344",
    prompt: `A garden in autumn light, late season perennials and seed heads of astilbe and echinacea, soft amber backlight, dew on grass blades, vertical composition, ${STYLE}`,
  },
  {
    filename: "studio-3.png",
    size: "768x1344",
    prompt: `An interior living wall of ferns pothos philodendron and moss in a double height atrium, soft daylight from a skylight above, white plaster wall, vertical composition, ${STYLE}`,
  },
  {
    filename: "studio-4.png",
    size: "768x1344",
    prompt: `A grouping of Balkan native perennials iris crocus and ornamental allium growing among weathered limestone rocks, soft spring morning light, vertical composition, ${STYLE}`,
  },

  // PROJECTS — 6 portrait images (768x1344)
  {
    filename: "project-1.png",
    size: "768x1344",
    prompt: `A sheltered courtyard of a restored Sarajevo townhouse, weathered limestone paving, a small central stone fountain, hornbeam hedge, climbing ivy on warm plaster walls, ${STYLE}`,
  },
  {
    filename: "project-2.png",
    size: "768x1344",
    prompt: `A long riverside terrace planted with ornamental grasses miscanthus and stipa moving in the wind, weathered steel planters, river visible beyond, soft overcast light, ${STYLE}`,
  },
  {
    filename: "project-3.png",
    size: "768x1344",
    prompt: `A double height residential living wall of lush ferns pothos philodendron and moss, contemporary interior with travertine floor, soft diffused daylight, ${STYLE}`,
  },
  {
    filename: "project-4.png",
    size: "768x1344",
    prompt: `A mountain hillside garden on Bjelasnica, native shrubs juniper and pine among weathered granite boulders, low clouds drifting, alpine meadow flowers, ${STYLE}`,
  },
  {
    filename: "project-5.png",
    size: "768x1344",
    prompt: `A gravel allée of Italian cypress trees underplanted with lavender and santolina, warm Herzegovinian stone wall in the background, strong Mediterranean sun, ${STYLE}`,
  },
  {
    filename: "project-6.png",
    size: "768x1344",
    prompt: `A garden walk of climbing roses and wisteria over a steel pergola, underplanted with salvia and catmint, soft dappled afternoon light, weathered stone path, ${STYLE}`,
  },

  // SERVICES — 1 portrait + 1 landscape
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

  // GALLERY — 5 images mixed orientations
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

async function generateOne(zai: any, job: ImageJob): Promise<boolean> {
  const outPath = path.join(OUT_DIR, job.filename);

  // Skip if already exists
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 50000) {
    console.log(`↻ skip (exists): ${job.filename}`);
    return true;
  }

  try {
    console.log(`▶ generating: ${job.filename}  [${job.size}]`);
    const t0 = Date.now();
    const response = await zai.images.generations.create({
      prompt: job.prompt,
      size: job.size,
    });

    if (!response.data || !response.data[0] || !response.data[0].base64) {
      throw new Error("No base64 in response");
    }

    const buffer = Buffer.from(response.data[0].base64, "base64");
    fs.writeFileSync(outPath, buffer);

    const kb = (buffer.length / 1024).toFixed(0);
    const sec = ((Date.now() - t0) / 1000).toFixed(1);
    console.log(`✓ ${job.filename}  (${kb} KB, ${sec}s)`);
    return true;
  } catch (err: any) {
    console.error(`✗ ${job.filename}: ${err.message}`);
    return false;
  }
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }

  const zai = await ZAI.create();
  console.log(`\n=== Avliya image generation ===`);
  console.log(`Output dir: ${OUT_DIR}`);
  console.log(`Total jobs: ${JOBS.length}\n`);

  let ok = 0;
  let fail = 0;
  for (const job of JOBS) {
    const success = await generateOne(zai, job);
    if (success) ok++;
    else fail++;
  }

  console.log(`\n=== Done ===`);
  console.log(`Success: ${ok}/${JOBS.length}`);
  if (fail > 0) console.log(`Failed: ${fail}`);
  console.log(`Files in ${OUT_DIR}:`);
  fs.readdirSync(OUT_DIR).forEach((f) => {
    const stat = fs.statSync(path.join(OUT_DIR, f));
    console.log(`  ${f}  (${(stat.size / 1024).toFixed(0)} KB)`);
  });
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
