const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'public', 'assets');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const images = [
  {
    filename: 'hero-bg.jpg',
    width: 1600,
    height: 900,
    seed: 101,
    prompt: 'modern architectural luxury building facade with sleek dark aluminium frame glass curtain wall structure, blue sky reflection, clean contemporary architecture photography, photorealistic 8k'
  },
  {
    filename: 'service-windows.jpg',
    width: 900,
    height: 600,
    seed: 202,
    prompt: 'modern luxury home with sleek dark aluminium framed double glazed sliding glass windows, clean minimalist architecture, daylight photography'
  },
  {
    filename: 'service-partitions.jpg',
    width: 900,
    height: 600,
    seed: 303,
    prompt: 'contemporary corporate office interior with sleek black aluminium framed clear glass partition walls, modern boardroom interior design'
  },
  {
    filename: 'service-doors.jpg',
    width: 900,
    height: 600,
    seed: 404,
    prompt: 'modern luxury aluminium framed double glass entry pivot doors for contemporary building entrance, architectural glass storefront'
  },
  {
    filename: 'service-curtain-walls.jpg',
    width: 900,
    height: 600,
    seed: 505,
    prompt: 'dramatic modern commercial architectural skyscraper with glass and aluminium curtain wall facade, structural glazing engineering'
  },
  {
    filename: 'service-tempered-glass.jpg',
    width: 900,
    height: 600,
    seed: 606,
    prompt: 'modern architectural frameless tempered glass balustrade railing on luxury balcony terrace with aluminium fittings, crystal clear safety glass'
  },
  {
    filename: 'service-maintenance.jpg',
    width: 900,
    height: 600,
    seed: 707,
    prompt: 'professional glazier craftsman installing and precision adjusting modern aluminium glass window frame with specialized tools'
  },
  {
    filename: 'project-villa.jpg',
    width: 900,
    height: 600,
    seed: 808,
    prompt: 'ultra luxury modern villa facade with massive floor to ceiling aluminium sliding glass panels, architectural evening warm lighting'
  },
  {
    filename: 'project-office.jpg',
    width: 900,
    height: 600,
    seed: 909,
    prompt: 'sleek modern executive boardroom with glass wall partitions and matte dark aluminium frames, corporate interior photography'
  },
  {
    filename: 'project-retail.jpg',
    width: 900,
    height: 600,
    seed: 1010,
    prompt: 'luxury boutique storefront with seamless glass facade and elegant aluminium architectural frame, commercial retail glazing'
  },
  {
    filename: 'project-balcony.jpg',
    width: 900,
    height: 600,
    seed: 1111,
    prompt: 'modern luxury apartment balcony with seamless clear glass balustrade and aluminium handrail overlooking city skyline'
  }
];

async function downloadImage(item) {
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(item.prompt)}?width=${item.width}&height=${item.height}&nologo=true&seed=${item.seed}`;
  const destPath = path.join(targetDir, item.filename);
  console.log(`Fetching ${item.filename}...`);

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP status ${res.status}`);
      const arrayBuffer = await res.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      if (buffer.length < 5000) {
        throw new Error(`Downloaded image too small (${buffer.length} bytes)`);
      }
      fs.writeFileSync(destPath, buffer);
      console.log(`✓ Successfully saved ${item.filename} (${buffer.length} bytes)`);
      return;
    } catch (err) {
      console.warn(`Attempt ${attempt} failed for ${item.filename}: ${err.message}`);
      if (attempt < 3) {
        await new Promise((r) => setTimeout(r, 2000));
      } else {
        throw err;
      }
    }
  }
}

async function run() {
  console.log('Starting download of AI generated assets...');
  for (const item of images) {
    try {
      await downloadImage(item);
    } catch (e) {
      console.error(`Failed to download ${item.filename}:`, e.message);
    }
  }
  console.log('All assets processed!');
}

run();
