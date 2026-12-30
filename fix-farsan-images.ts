import { getCliClient } from 'sanity/cli';
import { createReadStream, existsSync } from 'fs';
import { join } from 'path';

const client = getCliClient({ apiVersion: '2024-01-01' });

const BASE = join(process.cwd(), 'public', 'chuda');

const mappings = [
  {
    id: 'product-apna-mix-chatpata-mix',
    slug: 'apna-mix-chatpata-mix',
    name: 'Apna Mix (Chatpata Mix)',
    plate: 'Apna Mix Chuda _ OK/Apna Mix Chuda _ OK02.png',
    pack: 'Apna Mix Chuda _ OK/Apna Mix Chuda _ OK.png',
  },
  {
    id: 'product-bhakarwadi',
    slug: 'bhakarwadi',
    name: 'Bhakarwadi',
    plate: 'Bhakarwadi _ OK/Bhakarwadi.png',
    pack: 'Bhakarwadi _ OK/Bhakarwadi _ OK.png',
  },
  {
    id: 'product-farali-chivda',
    slug: 'farali-chivda',
    name: 'Farali Chivda',
    plate: 'Farrai Chuda _ OK/Ferrari Chuda.jpg',
    pack: 'Farrai Chuda _ OK/Farrai Chuda _ OK.png',
  },
  {
    id: 'product-garlic-mix',
    slug: 'garlic-mix',
    name: 'Garlic Mix',
    plate: 'Lahsun Chuda _ OK/Lahsun Chuda.jpg',
    pack: 'Lahsun Chuda _ OK/Lahsun Chuda _ OK.png',
  },
  {
    id: 'product-golden-mix-khatta-meetha',
    slug: 'golden-mix-khatta-meetha',
    name: 'Golden Mix (Khatta Meetha)',
    plate: 'Golden Chuda _ OK/Golden Chuda.jpg',
    pack: 'Golden Chuda _ OK/Golden Chuda _ OK.png',
  },
  {
    id: 'product-kachori',
    slug: 'kachori',
    name: 'Kachori',
    plate: 'Kachori _ OK/Kachori.png',
    pack: 'Kachori _ OK/Kachori _ OK.png',
  },
  {
    id: 'product-papdi',
    slug: 'papdi',
    name: 'Papdi',
    plate: 'Paapdi _ OK/Papdi.png',
    pack: 'Paapdi _ OK/Paapdi _ OK.png',
  },
  {
    id: 'product-sada-mix',
    slug: 'sada-mix',
    name: 'Sada Mix',
    plate: 'Sada MIx/Sada MIx.png',
    pack: 'Sada MIx/Sada Mix _ OK.png',
  },
  {
    id: 'product-schezwan-stick',
    slug: 'schezwan-stick',
    name: 'Schezwan Stick',
    plate: 'Sweets Shezwan _ OK/Shezwan Stick.png',
    pack: 'Sweets Shezwan _ OK/Sweets Shezwan _ OK.png',
  },
  {
    id: 'product-sev',
    slug: 'sev',
    name: 'Sev',
    plate: 'Sev _ OK/Sev.jpg',
    pack: 'Sev _ OK/Sev _ OK.png',
  },
  {
    id: 'product-shakarpara',
    slug: 'shakarpara',
    name: 'Shakarpara',
    plate: 'Shakkar Pada _ OK/Shakkar Pada.png',
    pack: 'Shakkar Pada _ OK/Shakkar Pada _ OK.png',
  },
];

async function uploadImage(relPath: string, filename: string) {
  const fullPath = join(BASE, relPath);
  if (!existsSync(fullPath)) {
    throw new Error(`Missing file: ${fullPath}`);
  }
  return client.assets.upload('image', createReadStream(fullPath), { filename });
}

async function main() {
  for (const m of mappings) {
    console.log(`\nProcessing ${m.name} (${m.id})...`);
    const plateExt = m.plate.split('.').pop();
    const packExt = m.pack.split('.').pop();
    const plateAsset = await uploadImage(m.plate, `${m.slug}-plate.${plateExt}`);
    console.log(`  Uploaded plate: ${plateAsset._id}`);
    const packAsset = await uploadImage(m.pack, `${m.slug}-pack.${packExt}`);
    console.log(`  Uploaded pack:  ${packAsset._id}`);

    await client
      .patch(m.id)
      .set({
        image: {
          _type: 'image',
          asset: { _type: 'reference', _ref: plateAsset._id },
        },
        images: [
          {
            _key: `pack-${m.slug}`,
            _type: 'image',
            asset: { _type: 'reference', _ref: packAsset._id },
          },
        ],
      })
      .commit();

    console.log(`  Patched ${m.id} successfully.`);
  }
  console.log('\nALL 11 FARSAN PRODUCTS UPDATED IN SANITY CMS!');
}

main().catch((err) => {
  console.error('FAILED:', err);
  process.exit(1);
});
