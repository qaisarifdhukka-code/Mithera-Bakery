import { getCliClient } from 'sanity/cli';
import { createReadStream, existsSync } from 'fs';
import { join } from 'path';

const client = getCliClient({ apiVersion: '2024-01-01' });

const BASE = join(process.cwd(), 'public', 'Mithera sweets');

const mappings = [
  {
    id: 'product-mango-fruit-barfi-sweets',
    slug: 'mango-fruit-barfi-sweets',
    name: 'Mango Fruit Barfi Sweets',
    plate: 'New folder (18)/Fruit Burfi 03 _ OK _ P.png',
    box: 'New folder (18)/Fruit Burfi 03 _ OK _ P.jpg',
  },
  {
    id: 'product-anjeer-karachi-halwa',
    slug: 'anjeer-karachi-halwa',
    name: 'Anjeer Karachi Halwa',
    plate: 'New folder (4)/Anjeer Karachi Halwa _ OK _ P.jpg',
    box: 'New folder (4)/Anjeer Karachi Halwa _ OK _ P Box.jpg',
  },
  {
    id: 'product-kesar-katli',
    slug: 'kesar-katli',
    name: 'Kesar Katli',
    plate: 'New folder (30)/Kesar Katli _ OK _ P.png',
    box: 'New folder (30)/Kesar Katli _ OK 01.jpg',
  },
  {
    id: 'product-dink-laddu',
    slug: 'dink-laddu',
    name: 'Dink Laddu',
    plate: 'New folder (12)/Dink Laddu _ OK _ P (2).jpg',
    box: 'New folder (12)/Dink Laddu _ OK _ P.jpg',
  },
  {
    id: 'product-kaju-malai-sweets',
    slug: 'kaju-malai-sweets',
    name: 'Kaju Malai Sweets',
    plate: 'New folder (25)/Kaju Malai _ OK.png',
    box: 'New folder (25)/Kaju Malai _ OK.jpg',
  },
  {
    id: 'product-aflatoon-kaju-ghee-dryfruits',
    slug: 'aflatoon-kaju-ghee-dryfruits',
    name: 'Aflatoon (Kaju Ghee Dry Fruits)',
    plate: 'New folder (22)/Kaju Dry Fruit Aflatoon.jpg',
    box: 'New folder (22)/Kaju Dry Fruit Aflatoon _ OK.jpg',
  },
  {
    id: 'product-aflatoon-kaju-kani',
    slug: 'aflatoon-kaju-kani',
    name: 'Aflatoon (Kaju Kani)',
    plate: 'New folder (21)/Kaaju Kaniya Aflatoon.png',
    box: 'New folder (21)/Kaaju Kaniya Aflatoon _ OK.jpg',
  },
  {
    id: 'product-aflatoon-regular',
    slug: 'aflatoon-regular',
    name: 'Aflatoon Regular',
    plate: 'New folder (2)/Aflatoon Regular _ OK3.png',
    box: 'New folder (2)/Aflatoon Regular _ 02 _ OK.jpg',
  },
  {
    id: 'product-mawa-singoli-khwaja',
    slug: 'mawa-singoli-khwaja',
    name: 'Mawa Singoli (Khwaja)',
    plate: 'New folder (32)/Khaja _ OK _ P.png',
    box: 'New folder (32)/Khaja.jpg',
  },
  {
    id: 'product-coconut-macaroon-cookies',
    slug: 'coconut-macaroon-cookies',
    name: 'Coconut Macaroon Cookies',
    plate: 'New folder (33)/Macaroons _ OK _ P.png',
    box: 'New folder (33)/Macaroons _ 04 _ OK.jpg',
  },
  {
    id: 'product-fancy-mawa-sweets',
    slug: 'fancy-mawa-sweets',
    name: 'Fancy Mawa Sweets',
    plate: 'New folder (38)/Mawa Fancy 03 _ OK _ P.png',
    box: 'New folder (38)/Mawa Fancy 03 _ OK _ P.jpg',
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
    const boxExt = m.box.split('.').pop();
    const plateAsset = await uploadImage(m.plate, `${m.slug}-plate.${plateExt}`);
    console.log(`  Uploaded plate: ${plateAsset._id}`);
    const boxAsset = await uploadImage(m.box, `${m.slug}-box.${boxExt}`);
    console.log(`  Uploaded box:   ${boxAsset._id}`);

    await client
      .patch(m.id)
      .set({
        image: {
          _type: 'image',
          asset: { _type: 'reference', _ref: plateAsset._id },
        },
        images: [
          {
            _key: `box-${m.slug}`,
            _type: 'image',
            asset: { _type: 'reference', _ref: boxAsset._id },
          },
        ],
      })
      .commit();

    console.log(`  Patched ${m.id} successfully.`);
  }
  console.log('\nALL 11 SWEETS/COOKIES PRODUCTS UPDATED IN SANITY CMS!');
}

main().catch((err) => {
  console.error('FAILED:', err);
  process.exit(1);
});
