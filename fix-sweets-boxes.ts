import { getCliClient } from 'sanity/cli';
import { createReadStream, existsSync } from 'fs';
import { join } from 'path';

const client = getCliClient({ apiVersion: '2024-01-01' });
const BASE = join(process.cwd(), 'public', 'Mithera sweets');

const mappings = [
  { id: 'product-pista-fruit-barfi-sweets', slug: 'pista-fruit-barfi-sweets', box: 'New folder (16)/Fruit Burfi 01 _ OK _ P.jpg' },
  { id: 'product-white-tiranga-fruit-sweets', slug: 'white-tiranga-fruit-sweets', box: 'New folder (17)/Fruit Burfi 02 _ OK _ P.jpg' },
  { id: 'product-anjeer-dryfruit-halwa', slug: 'anjeer-dryfruit-halwa', box: 'New folder (3)/Anjeer Halwa _ OK _ P _ Box.jpg' },
  { id: 'product-anjeer-katli', slug: 'anjeer-katli', box: 'New folder (5)/Anjeer Katli _ OK _ P _ Box.jpg' },
  { id: 'product-asan-karachi-halwa', slug: 'asan-karachi-halwa', box: 'New folder (6)/Asens Karachi Halwa _ OK _ P.jpg' },
  { id: 'product-badam-karachi-halwa', slug: 'badam-karachi-halwa', box: 'New folder (7)/Badam Karachi Halwa _ OK _ P.jpg' },
  { id: 'product-butterscotch-malai', slug: 'butterscotch-malai', box: 'New folder (10)/Butter Scotch Malai _ OK _ P.jpg' },
  { id: 'product-dry-fruit-halwa', slug: 'dry-fruit-halwa', box: 'New folder (14)/Dry Fruit Halwa.jpg' },
  { id: 'product-dudhi-halwa', slug: 'dudhi-halwa', box: 'New folder (15)/Dudhi Halwa _ OK _ P.jpg' },
  { id: 'product-gulab-jamun', slug: 'gulab-jamun', box: 'New folder (19)/Gulab Jamun _ OK _ P.jpg' },
  { id: 'product-kaju-katli', slug: 'kaju-katli', box: 'New folder (24)/Kaju Katli _ OK _ P.jpg' },
  { id: 'product-kaju-roll', slug: 'kaju-roll', box: 'New folder (28)/Kaju Roll _ OK _ P.jpg' },
  { id: 'product-kala-jamun', slug: 'kala-jamun', box: 'New folder (29)/Kala Jamun _ OK _ P.jpg' },
  { id: 'product-kesar-peda', slug: 'kesar-peda', box: 'New folder (31)/Kesar Peda _ OK _ P.jpg' },
  { id: 'product-methi-laddu', slug: 'methi-laddu', box: 'New folder (40)/Methi Laddu _ OK _ P.jpg' },
  { id: 'product-motichoor-laddu', slug: 'motichoor-laddu', box: 'New folder (42)/Motichoor Laddus _ OK _ P.jpg' },
  { id: 'product-pineapple-karachi-halwa', slug: 'pineapple-karachi-halwa', box: 'New folder (43)/Pineapple Karachi Halwa _ OK _ P.jpg' },
  { id: 'product-pineapple-malai-sweets', slug: 'pineapple-malai-sweets', box: 'New folder (44)/Pineapple Malai _ OK _ P.jpg' },
  { id: 'product-pista-malai-sweets', slug: 'pista-malai-sweets', box: 'New folder (45)/Pista Malai _ OK _ P.jpg' },
  { id: 'product-pista-roll', slug: 'pista-roll', box: 'New folder (46)/Pista Roll _ OK _ P.jpg' },
  { id: 'product-rasmalai', slug: 'rasmalai', box: 'New folder (47)/Ras Malai _ OK _ P.jpg' },
  { id: 'product-rasgulla', slug: 'rasgulla', box: 'New folder (48)/Rasgulla _ OK _ P.jpg' },
  { id: 'product-white-peda', slug: 'white-peda', box: 'New folder (50)/White Peda __ OK _ P.jpg' },
  { id: 'product-aflatoon-desi-ghee-dryfruits', slug: 'aflatoon-desi-ghee-dryfruits', box: 'New folder/Aflatoon Regular _ 01 _ OK.jpg' },
];

async function main() {
  for (const m of mappings) {
    const fullPath = join(BASE, m.box);
    if (!existsSync(fullPath)) {
      console.warn(`SKIP (missing): ${fullPath}`);
      continue;
    }
    console.log(`Uploading box for ${m.slug}...`);
    const ext = m.box.split('.').pop();
    const asset = await client.assets.upload('image', createReadStream(fullPath), {
      filename: `${m.slug}-box.${ext}`,
    });
    await client
      .patch(m.id)
      .set({
        images: [
          {
            _key: `box-${m.slug}`,
            _type: 'image',
            asset: { _type: 'reference', _ref: asset._id },
          },
        ],
      })
      .commit();
    console.log(`  Patched ${m.id} (${asset._id})`);
  }
  console.log('\nALL 24 BOX IMAGES UPDATED IN SANITY CMS!');
}

main().catch((err) => {
  console.error('FAILED:', err);
  process.exit(1);
});
