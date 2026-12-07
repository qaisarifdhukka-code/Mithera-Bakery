# Mithera Sweets & Bakery — Master Product Catalog, Pricing & Image File Guide

> **Sources:**
> - Product & Pricing List: [`productlist.txt`](file:///d:/Work/Mithera%20Sweets/Website-2.0/acctle/productlist.txt)
> - Voice Note Transcript (Client Pricing Explanation)
> - Sanity Product Schema: [`sanity/schemas/product.ts`](file:///d:/Work/Mithera%20Sweets/Website-2.0/acctle/sanity/schemas/product.ts)
> - Local Image Assets: `public/Mithera _ PLate Images/Mithera _ PLate Images/` (165 files / 83 subjects) & `public/Mithera _ Box Images/` (65 files)

---

## 1. Pricing & Weight Rules (Per Voice Transcript)

Per the client's voice transcript:
1. **Standard Weight-Based Products (75 items):** Every line with three underscore/dash-separated prices after `1Kg` / `1kg` follows the exact order:
   * **1st Price (`1 kg`):** Full kg rate (१ किलो)
   * **2nd Price (`500 g`):** Half kg rate (आधा किलो)
   * **3rd Price (`250 g`):** Quarter kg rate (पाव किलो)
   * *Example:* `Kaju katli 1Kg -1000 _500_250` → **1 kg: ₹1,000** | **500 g: ₹500** | **250 g: ₹250**
2. **Per-Piece Products — Bengali Sweets (5 items):** Priced per **`1 pc`** (`1 pic` in `productlist.txt`).

---

## 2. Category Summary (80 Total Products)

| # | Source Section (`productlist.txt`) | Suggested Sanity / Shop Category | Product Count | Pricing Unit |
| :-: | :--- | :--- | :-: | :--- |
| 1 | Kaju Sweets | `Dry Fruit Sweets` *(or `Indian Sweets`)* | 6 | 1 kg / 500 g / 250 g |
| 2 | Malai Sweets | `Pure Milk Barfi` *(or `Indian Sweets`)* | 6 | 1 kg / 500 g / 250 g |
| 3 | Barfi Sweets | `Pure Milk Barfi` *(or `Indian Sweets`)* | 3 | 1 kg / 500 g / 250 g |
| 4 | Mawa sweets | `Pure Milk Barfi` *(or `Indian Sweets`)* | 4 | 1 kg / 500 g / 250 g |
| 5 | Peda sweets | `Peda's` *(or `Indian Sweets`)* | 2 | 1 kg / 500 g / 250 g |
| 6 | Laddu | `Ladu` *(or `Indian Sweets`)* | 3 | 1 kg / 500 g / 250 g |
| 7 | Halwa | `Halwa's` *(or `Indian Sweets`)* | 8 | 1 kg / 500 g / 250 g |
| 8 | Bengali Sweets | `Bengali Sweets` | 5 | Per Piece (`1 pc`) |
| 9 | Other sweets | `Indian Sweets` *(Aflatoon / Nankhatai / Khwaja)* | 10 | 1 kg / 500 g / 250 g |
| 10 | Farsan | `Namkeen` *(or `Puffs & Savouries`)* | 12 | 1 kg / 500 g / 250 g |
| 11 | Coockies | `Cookies` *(or `Cookies & Biscuits`)* | 21 | 1 kg / 500 g / 250 g |
| | **Total** | | **80** | |

---

## 3. Complete Product & Price Catalog

> **Note on Image Files:** Below, `_ P.jpg` (or `_ P.png`) refers to the lighter web-optimized file inside `public/Mithera _ PLate Images/Mithera _ PLate Images/`, while `.png` is the larger master file (1254 × 1254 px). Entries marked **Verify** need visual confirmation before final publishing in Sanity.

### 3.1 Kaju Sweets (6 Items)

| # | Clean Product Name | Slug | Source Name (`productlist.txt`) | 1 kg | 500 g | 250 g | Matched Plate Image File |
| :-: | :--- | :--- | :--- | --: | --: | --: | :--- |
| 1 | **Kaju Katli** | `kaju-katli` | `Kaju katli` | ₹1,000 | ₹500 | ₹250 | `Cashew Katli Star with Milk Jar _ OK _ P.png` *(Exact)* |
| 2 | **Kesar Katli** | `kesar-katli` | `Kesar katli` | ₹1,100 | ₹550 | ₹275 | *Verify* (`Glossy Orange Sweets with Nuts _ OK _ P.jpg` or similar) |
| 3 | **Anjeer Katli** | `anjeer-katli` | `Anjeer katli` | ₹1,200 | ₹600 | ₹300 | `Glossy Anjeer Katli on Golden Plate _ OK _ P.jpg` *(Exact)* |
| 4 | **Kaju Roll** | `kaju-roll` | `Kaju Roll` | ₹1,000 | ₹500 | ₹250 | `Silver Leaf Kaju Rolls with Cashews _ OK _ P.jpg` *(Exact)* |
| 5 | **Pista Roll** | `pista-roll` | `Pista Roll` | ₹1,000 | ₹500 | ₹250 | `Pistachio Roll Mithai Platter _ OK _ P.jpg` *(Exact)* |
| 6 | **Sugar-Free Roll** | `sugar-free-roll` | `Sugar - free Roll` *(1kg label omitted in source)* | ₹1,200 | ₹600 | ₹300 | *Verify* (`Ornate Fig and Nut Barfi Platter __ OK _ P.jpg` / `Golden Nut Bar Festive Still Life _ OK.png`) |

---

### 3.2 Malai Sweets (6 Items)

| # | Clean Product Name | Slug | Source Name (`productlist.txt`) | 1 kg | 500 g | 250 g | Matched Plate Image File |
| :-: | :--- | :--- | :--- | --: | --: | --: | :--- |
| 7 | **Kalakand Sweets** | `kalakand-sweets` | `Kalakand Sweets` | ₹680 | ₹340 | ₹170 | *Verify* (`Elegant Yellow-and-White Burfi Platter _ OK _ P.jpg`) |
| 8 | **Mango Malai Sweets** | `mango-malai-sweets` | `Mango malai sweets` | ₹680 | ₹340 | ₹170 | `Plain Mango Barfi Pyramid on Ornate Plate _ OK _ P.jpg` *(Verify vs Mango Fruit Barfi)* |
| 9 | **Butterscotch Malai** | `butterscotch-malai` | `Butter scotch malai` | ₹680 | ₹340 | ₹170 | `Golden Butter Scotch Mawa Sweet Platter _ OK _ P.jpg` *(Exact)* |
| 10 | **Kaju Malai Sweets** | `kaju-malai-sweets` | `Kaju malai sweets` | ₹680 | ₹340 | ₹170 | *Verify* (`Royal Nut-Studded Indian Sweets _ OK _ P.jpg` / `Golden Plate of Indian Nut Sweets _ OK _ P.jpg`) |
| 11 | **Pista Malai Sweets** | `pista-malai-sweets` | `Pista malai sweets` | ₹680 | ₹340 | ₹170 | *Verify* (`Pistachio Burfi on a Golden Plate _ OK _ P.jpg` / `Golden Plate with Green Burfi and Nuts _ OK _ P.jpg`) |
| 12 | **Pineapple Malai Sweets** | `pineapple-malai-sweets` | `Pineapple malai sweets` | ₹680 | ₹340 | ₹170 | `Pineapple Malai Sweets on Golden Plate _ OK _ P.jpg` *(Exact)* |

---

### 3.3 Barfi Sweets (3 Items)

| # | Clean Product Name | Slug | Source Name (`productlist.txt`) | 1 kg | 500 g | 250 g | Matched Plate Image File |
| :-: | :--- | :--- | :--- | --: | --: | --: | :--- |
| 13 | **White Tiranga Fruit Sweets** | `white-tiranga-fruit-sweets` | `White Tiranga Fruit Sweets` | ₹650 | ₹325 | ₹162 | *Verify* (`Festive Pink Layered Barfi Platter _ OK _ P.jpg` / `Cherry Mawa Burfi on Golden Plate _ OK _ P.png`) |
| 14 | **Pista Fruit Barfi Sweets** | `pista-fruit-barfi-sweets` | `Barfi Pista Fruit Barfi Sweets` *(duplicate word `Barfi`)* | ₹650 | ₹325 | ₹162 | *Verify* (`Pistachio Barfi on an Ornate Golden Plate _ OK _ P.jpg` / `Pistachio Burfi on a Golden Platter _ OK _ P.jpg`) |
| 15 | **Mango Fruit Barfi Sweets** | `mango-fruit-barfi-sweets` | `Mango Fruit Barfi Sweets` *(line break in source)* | ₹650 | ₹325 | ₹162 | *Verify* (`Plain Mango Barfi Pyramid on Ornate Plate _ OK _ P.jpg` / `Vibrant Nut-Studded Burfi Platter _ OK _ P.jpg`) |

---

### 3.4 Mawa Sweets (4 Items)

| # | Clean Product Name | Slug | Source Name (`productlist.txt`) | 1 kg | 500 g | 250 g | Matched Plate Image File |
| :-: | :--- | :--- | :--- | --: | --: | --: | :--- |
| 16 | **Mawa Slice Roll Sweets** | `mawa-slice-roll-sweets` | `Mawa slice roll sweets` | ₹650 | ₹325 | ₹162 | *Verify* (Check existing `public/images/products/Mava barfi.png` or festive barfi platters) |
| 17 | **Pista Mawa Slice Roll Sweets** | `pista-mawa-slice-roll-sweets` | `Pista Mawa slice roll sweets` | ₹650 | ₹325 | ₹162 | *Verify* (`Pistachio Burfi on a Golden Plate _ OK _ P.jpg` / `Golden Plate with Green Burfi and Nuts _ OK _ P.jpg`) |
| 18 | **Chocolate Mawa Slice Roll Sweets** | `chocolate-mawa-slice-roll-sweets` | `Chocolate Mawa slice roll sweets` | ₹650 | ₹325 | ₹162 | *Verify* |
| 19 | **Fancy Mawa Sweets** | `fancy-mawa-sweets` | `Fancy Mawa sweets` | ₹650 | ₹325 | ₹162 | *Verify* (`Cherry Mawa Burfi on Golden Plate _ OK _ P.png` / `Festive Golden Sweets Platter _ OK _ P.jpg`) |

---

### 3.5 Peda Sweets (2 Items)

| # | Clean Product Name | Slug | Source Name (`productlist.txt`) | 1 kg | 500 g | 250 g | Matched Plate Image File |
| :-: | :--- | :--- | :--- | --: | --: | --: | :--- |
| 20 | **White Peda** | `white-peda` | `White peda` | ₹580 | ₹290 | ₹145 | *Verify* (`Elegant Silver-Leaf Kaju Peda Platter _ OK _ P.jpg` / `Ornate Peda Sweets with Rose Petals _ OK _ P.jpg` / `Golden Peda Platter with Nuts and Crumbs __ OK _ P.jpg`) |
| 21 | **Kesar Peda** | `kesar-peda` | `Kesar peda` | ₹580 | ₹290 | ₹145 | `Golden Saffron Peda Platter _ OK _ P.jpg` *(Exact)* |

---

### 3.6 Laddu (3 Items)

| # | Clean Product Name | Slug | Source Name (`productlist.txt`) | 1 kg | 500 g | 250 g | Matched Plate Image File |
| :-: | :--- | :--- | :--- | --: | --: | --: | :--- |
| 22 | **Methi Laddu** | `methi-laddu` | `Methi laddu` | ₹600 | ₹300 | ₹150 | `Golden Methi Laddus on Ornate Plate _ OK _ P.jpg` *(Exact)* |
| 23 | **Dink Laddu** | `dink-laddu` | `Dink Laddu` | ₹500 | ₹250 | ₹125 | *Verify* (See extra Laddu photos in Section 5) |
| 24 | **Motichoor Laddu** | `motichoor-laddu` | `Motichoor laddu` | ₹280 | ₹140 | ₹70 | `Almond-Topped Orange Motichoor Laddus _ OK _ P.jpg` *(Exact)* |

---

### 3.7 Halwa (8 Items)

| # | Clean Product Name | Slug | Source Name (`productlist.txt`) | 1 kg | 500 g | 250 g | Matched Plate Image File |
| :-: | :--- | :--- | :--- | --: | --: | --: | :--- |
| 25 | **Dry Fruit Halwa** | `dry-fruit-halwa` | `Dry fruit halwa` | ₹800 | ₹400 | ₹200 | *Verify* (Currently uses `public/images/products/Dry fruit halwa.png`; check `Golden Fig and Nut Dessert Platter _ OK _ P.jpg` / `Ruby Almond Barfi on Golden Plate _ OK _ P.jpg`) |
| 26 | **Anjeer Dry Fruit Halwa** | `anjeer-dryfruit-halwa` | `Anzeer Dryfruit halwa` | ₹800 | ₹400 | ₹200 | *Verify* (`Golden Fig and Nut Dessert Platter _ OK _ P.jpg`) |
| 27 | **Dudhi Halwa** | `dudhi-halwa` | `Dudhi halwa` | ₹300 | ₹150 | ₹75 | *Verify* (`Ornate Green Halwa on Wooden Table _ OK _ P.jpg` — check if Dudhi or Pista Karachi) |
| 28 | **Pista Karachi Halwa** | `pista-karachi-halwa` | `Pista Karachi halwa` | ₹400 | ₹200 | ₹100 | *Verify* (`Ornate Green Halwa on Wooden Table _ OK _ P.jpg`) |
| 29 | **Badam Karachi Halwa** | `badam-karachi-halwa` | `Badam Karachi halwa` | ₹500 | ₹250 | ₹125 | *Verify* (`Rustic Almond Sweets with Ghee and Blossoms _ OK _ P.jpg` / `public/images/products/Karachi halwa.png`) |
| 30 | **Anjeer Karachi Halwa** | `anjeer-karachi-halwa` | `Anjeer karachi halwa` | ₹580 | ₹290 | ₹145 | *Verify* (`Ornate Fig and Nut Barfi Platter __ OK _ P.jpg`) |
| 31 | **Pineapple Karachi Halwa** | `pineapple-karachi-halwa` | `Pineapple Karachi halwa` | ₹500 | ₹250 | ₹125 | *Verify* (`Golden Pineapple Dessert Pyramid copy _ OK _ P.jpg` / `Golden Pineapple Barfi Still Life _ OK _ P.jpg`) |
| 32 | **Asan Karachi Halwa** ⚠️ | `asan-karachi-halwa` | `Asan Karachi halwa` | ₹300 | ₹150 | **₹70** ⚠️ | *Verify* (Confirm name `"Asan"` vs `"Sada"`, and 250 g rate `₹70` vs `₹75`) |

---

### 3.8 Bengali Sweets (5 Items — Priced Per Piece)

| # | Clean Product Name | Slug | Source Name (`productlist.txt`) | Unit | Price | Matched Plate Image File |
| :-: | :--- | :--- | :--- | :-: | --: | :--- |
| 33 | **Kala Jamun** | `kala-jamun` | `Kala jamun` | `1 pc` | ₹25 | `Golden Plate of Kala Jamun _ OK _ P.jpg` *(Exact; also `Ornate Kala Jamun Dessert Platter _ OK _ P.jpg`)* |
| 34 | **Gulab Jamun** | `gulab-jamun` | `Gulab jamun` | `1 pc` | ₹25 | `Ornate Gulab Jamun Festive Platter _ OK _ P.jpg` *(Exact)* |
| 35 | **Rasmalai** | `rasmalai` | `Rasmalai` | `1 pc` | ₹40 | `Luxurious Saffron Ras Malai Platter _ OK _ P.jpg` *(Exact)* |
| 36 | **Rasgulla** | `rasgulla` | `Rasgulla` | `1 pc` | ₹25 | `Luxurious Pistachio-Topped Rasgulla Platter _ OK _ P.jpg` *(Exact)* |
| 37 | **Cham Cham** | `cham-cham` | `Cham cham` | `1 pc` | ₹35 | `Coconut-Covered Pink Sweets Platter _ OK _ P.jpg` *(Likely match — Verify)* |

---

### 3.9 Other Sweets (10 Items)

| # | Clean Product Name | Slug | Source Name (`productlist.txt`) | 1 kg | 500 g | 250 g | Matched Plate Image File |
| :-: | :--- | :--- | :--- | --: | --: | --: | :--- |
| 38 | **Aflatoon (Desi Ghee Dry Fruits)** | `aflatoon-desi-ghee-dryfruits` | `Aflatoon - desi ghee dryfruits` | ₹550 | ₹275 | ₹137 | `Festive Aflatoon Sweet Platter _ OK _ P.jpg` *(Exact)* |
| 39 | **Aflatoon (Kaju Ghee Dry Fruits)** | `aflatoon-kaju-ghee-dryfruits` | `Aflatoon - kaju ghee dryfruits` | ₹450 | ₹225 | ₹112 | `Festive Aflatoon Sweet Platter _ OK _ P.jpg` *(Shared/Verify)* |
| 40 | **Aflatoon (Kaju Kani)** | `aflatoon-kaju-kani` | `Aflatoon - kaju kani` | ₹320 | ₹160 | ₹80 | *Verify* |
| 41 | **Aflatoon Regular** | `aflatoon-regular` | `Aflatoon Regular` | ₹300 | ₹150 | ₹75 | *Verify* |
| 42 | **Khopra Nankhatai** | `khopra-nankhatai` | `Khopra Nakhatai` | ₹300 | ₹150 | ₹75 | *Verify* (`Festive Coconut Sweet Platter _ OK _ P.jpg` / `Golden Coconut Almond Sweets _ OK _ P.jpg` / `Golden Coconut Sweet Platter _ OK _ P.jpg`) |
| 43 | **Rava Til Nankhatai** ⚠️ | `rava-til-nankhatai` | `Rava til Nankhatai` | **₹240** ⚠️ | **₹140** ⚠️ | **₹70** ⚠️ | *Verify* (Math flag: ₹240 → half is ₹120 / ₹60, or ₹140 / ₹70 → 1 kg is ₹280) |
| 44 | **Rava Maida Nankhatai** | `rava-maida-nankhatai` | `Rava meda Nankhatai` | ₹220 | ₹110 | ₹55 | *Verify* |
| 45 | **Maida Double Nankhatai** | `maida-double-nankhatai` | `Meda double Nankhatai` | ₹180 | ₹90 | ₹45 | *Verify* |
| 46 | **Rava Nankhatai** | `rava-nankhatai` | `Rava Nankhatai` | ₹150 | ₹75 | ₹37 | *Verify* |
| 47 | **Mawa Singoli (Khwaja)** | `mawa-singoli-khwaja` | `Mawa Singoli (Khwaja)` | ₹300 | ₹150 | ₹75 | *Verify* |

---

### 3.10 Farsan / Namkeen (12 Items)

| # | Clean Product Name | Slug | Source Name (`productlist.txt`) | 1 kg | 500 g | 250 g | Matched Plate Image File |
| :-: | :--- | :--- | :--- | --: | --: | --: | :--- |
| 48 | **Sev** | `sev` | `Sev` | ₹220 | ₹110 | ₹55 | `Golden Sev Platter with Indian Ingredients _ OK _ P.jpg` *(Also 4 other Sev photos)* |
| 49 | **Apna Mix (Chatpata Mix)** | `apna-mix-chatpata-mix` | `Apna mix (Chatpata Mix)` | ₹220 | ₹110 | ₹55 | `Golden Platter of Indian Namkeen Mix _ OK _ P.jpg` *(Verify vs other Mix photos)* |
| 50 | **Navratna Mix** | `navratna-mix` | `Navratna mix` | ₹220 | ₹110 | ₹55 | `Golden Platter of Indian Snack Mix _ OK _ P.jpg` *(Verify vs other Mix photos)* |
| 51 | **Papdi** | `papdi` | `Papdi` | ₹220 | ₹110 | ₹55 | `Festive Golden Papdi Snack Platter _ OK _ P.jpg` *(Exact; also `Golden Sev Platter with Papdi Crisps _ OK _ P.jpg`)* |
| 52 | **Kachori** | `kachori` | `Kachori` | ₹240 | ₹120 | ₹60 | *No matching plate photo yet* |
| 53 | **Bhakarwadi** | `bhakarwadi` | `Bhakarwadi` | ₹240 | ₹120 | ₹60 | *No matching plate photo yet* |
| 54 | **Shakarpara** | `shakarpara` | `Shakarpara` | ₹240 | ₹120 | ₹60 | *No matching plate photo yet* |
| 55 | **Golden Mix (Khatta Meetha)** | `golden-mix-khatta-meetha` | `Golden mix (Khtta Meetha )` | ₹240 | ₹120 | ₹60 | *Verify* (`Traditional Sev Mix Still Life _ OK _ P.jpg` / `Golden Sev Platter with Toppings _ OK _ P.jpg`) |
| 56 | **Sada Mix** | `sada-mix` | `Sada mix` | ₹240 | ₹120 | ₹60 | *Verify* (`Golden Sev Platter with Traditional Ingredients _ OK _ P.jpg`) |
| 57 | **Garlic Mix** | `garlic-mix` | `Garlic mix` | ₹240 | ₹120 | ₹60 | *Verify* (`Golden Sev Platter with Spices _ OK _ P.jpg`) |
| 58 | **Schezwan Stick** | `schezwan-stick` | `Schezwan stick` | ₹240 | ₹120 | ₹60 | *No matching plate photo yet* |
| 59 | **Farali Chivda** | `farali-chivda` | `Farali chewda` | ₹380 | ₹190 | ₹95 | `Golden Plate of Spiced Chude and Dry Fruits _ OK _ P.jpg` *(Exact)* |

---

### 3.11 Cookies (21 Items)

| # | Clean Product Name | Slug | Source Name (`productlist.txt`) | 1 kg | 500 g | 250 g | Matched Plate Image File |
| :-: | :--- | :--- | :--- | --: | --: | --: | :--- |
| 60 | **Shrewsbury Cookies** | `shrewsbury-cookies` | `Shrewsbury coockies` | ₹460 | ₹230 | ₹115 | `Golden Shortbread Cookies with Nuts _ OK _ P.jpg` *(Verify)* |
| 61 | **Kaju Macaroon Cookies** | `kaju-macaroon-cookies` | `Kaju macroom coockies` | ₹460 | ₹230 | ₹115 | *Verify* (`Golden Nut-Topped Cookie Platter _ OK.png` / `Golden Plate of Nut-Topped Cookies _ OK _ P.jpg`) |
| 62 | **Dry Fruits Cookies** | `dry-fruits-cookies` | `Dry fruits coockies` | ₹460 | ₹230 | ₹115 | `Golden Nut Cookies with Toppings and Bowls _ OK.png` *(Verify)* |
| 63 | **Honey Cookies** | `honey-cookies` | `Honey coockies` | ₹460 | ₹230 | ₹115 | *Verify* |
| 64 | **Anjeer Cookies** | `anjeer-cookies` | `Anjeer coockies` | ₹460 | ₹230 | ₹115 | *Verify* |
| 65 | **Almond Cookies** | `almond-cookies` | `Almonds coockies` | ₹400 | ₹200 | ₹100 | `Luxurious Golden Almond Cookie Platter _ OK _ P.jpg` *(Exact)* |
| 66 | **Butter Cookies** | `butter-cookies` | `Butter cookies` | ₹400 | ₹200 | ₹100 | *Verify* (`Golden Shortbread Cookies with Nuts _ OK _ P.jpg`) |
| 67 | **Chocolate Cookies** | `chocolate-cookies` | `Chocolate coockies` | ₹400 | ₹200 | ₹100 | `Golden Plate of Chocolate Cookies and Bowls _ OK _ P.jpg` *(Exact)* |
| 68 | **Elaichi Cookies** | `elaichi-cookies` | `Elaichi coockies` | ₹400 | ₹200 | ₹100 | *Verify* |
| 69 | **Fruit Cookies** | `fruit-cookies` | `Fruit coockies` | ₹400 | ₹200 | ₹100 | `Golden Plate of Nutty Fruit Cookies _ OK copy.jpg` *(Exact — note `_ OK copy.jpg` naming)* |
| 70 | **Jeera Cookies** | `jeera-cookies` | `Jeera coockies` | ₹360 | ₹180 | ₹90 | `Golden Cumin Cookie Platter _ OK _ P.jpg` *(Exact — Cumin = Jeera)* |
| 71 | **Royal Cookies** | `royal-cookies` | `Royal coockies` | ₹400 | ₹200 | ₹100 | *Verify* |
| 72 | **Ajwain Cookies** | `ajwain-cookies` | `Ajwain coockies` | ₹360 | ₹180 | ₹90 | *Verify* |
| 73 | **Pista Cookies** | `pista-cookies` | `Pista coockies` | ₹400 | ₹200 | ₹100 | `Golden Pistachio Cookies with Nuts _ OK _ P.jpg` *(Exact)* |
| 74 | **Maska Chaska Cookies** | `maska-chaska-cookies` | `Maska chaska coockies` | ₹460 | ₹230 | ₹115 | *Verify* |
| 75 | **Til Macaroon Cookies** | `til-macaroon-cookies` | `Til macroom coockies` | ₹400 | ₹200 | ₹100 | `Golden Almond Sesame Cookies on Ornate Plate _  OK _ P.jpg` *(Exact — Sesame = Til)* |
| 76 | **Double Cookies** | `double-cookies` | `Double coockies` | ₹360 | ₹180 | ₹90 | `Golden Plate of Two-Tone Cocoa Cookies _ OK _ P.jpg` *(Verify)* |
| 77 | **Choco Chip Cookies** | `choco-chip-cookies` | `Choco chips coockies` | ₹400 | ₹200 | ₹100 | `ZZZ _ Golden Plate of Chocolate Chip Cookies _ OK _ P.jpg` *(Exact)* |
| 78 | **Jam Cookies** | `jam-cookies` | `Jam coockies` | ₹360 | ₹180 | ₹90 | *Verify* |
| 79 | **Almond Macaroon Cookies** | `almond-macaroon-cookies` | `Almonds macroom coockies` | ₹360 | ₹180 | ₹90 | *Verify* (`Golden Almond Sesame Cookies on Ornate Plate _  OK _ P.jpg` / `Golden Plate of Nut-Topped Cookies _ OK _ P.jpg`) |
| 80 | **Coconut Macaroon Cookies** | `coconut-macaroon-cookies` | `Coconut macroom coockies` | ₹360 | ₹180 | ₹90 | `Golden Coconut Macaroons on Ornate Plate _ OK _ P.jpg` *(Exact)* |

---

## 4. Data Quality Audit & Corrections Needed

### 4.1 Pricing & Math Flags (Confirm with Client)
| Line | Product | Raw Rates (`1kg_500g_250g`) | Issue Found |
| :-: | :--- | :--- | :--- |
| 62 | `Rava til Nankhatai` | `240_140_70` | **Rate mismatch:** Half of ₹240 should be **₹120 / ₹60**, OR if 500 g is ₹140 and 250 g is ₹70, then 1 kg should be **₹280**. |
| 47 | `Asan Karachi halwa` | `300_150_70` | **Quarter-kg rounding / typo:** Half of ₹150 is **₹75**, listed as **₹70**. Also verify whether `"Asan"` is `"Sada"`, `"Aasan"`, or `"Assam"`. |
| 19–28, 57–58, 65 | Barfi, Mawa, Aflatoon (2), Rava Nankhatai | `650_325_162`, `550_275_137`, `450_225_112`, `150_75_37` | **Intentional `.50` floor rounding:** Odd half-kg prices rounded down by ₹0.50 for 250 g (`162.5→162`, `137.5→137`, `112.5→112`, `37.5→37`). |
| 8 | `Sugar - free Roll` | `-1200_600_300` | Missing `1kg` text label in raw txt; clearly `1 kg = ₹1,200`, `500 g = ₹600`, `250 g = ₹300`. |
| 21–22 | `Mango Fruit Barfi Sweets` | `-1kg \n -650_325_162` | Accidental newline split across lines 21–22 in `productlist.txt`. |

### 4.2 Spelling Corrections Applied in Clean Names
* `Coockies` / `coockies` → **Cookies** (lines 82–103)
* `macroom` → **Macaroon** (lines 84, 98, 102, 103)
* `Anzeer` → **Anjeer** (line 41)
* `Nakhatai` → **Nankhatai** (line 61)
* `meda` / `Meda` → **Maida** (lines 63, 64)
* `Khtta Meetha` → **Khatta Meetha** (line 76)
* `chewda` → **Chivda** (line 80)
* `Barfi Pista Fruit Barfi Sweets` → **Pista Fruit Barfi Sweets** (removed duplicate leading `Barfi`, line 20)
* `1 pic` → **1 pc** (lines 50–54)

---

## 5. Extra Plate Photos & Unmapped Assets Inventory

### 5.1 Plate Images in `public/Mithera _ PLate Images/` NOT Listed in `productlist.txt`
These products have finished studio photos in `public/Mithera _ PLate Images/Mithera _ PLate Images/`, but have **no price entry** in `productlist.txt`:
1. **Banana Chips (3 photos):**
   * `Golden Banana Chips Feast _ OK _ P.jpg`
   * `Ornate Spiced Banana Chips Platter _ OK _ P.jpg`
   * `Spiced Banana Chips on Ornate Plate _ OK _ P.jpg`
2. **Besan Ladoo (1 photo):**
   * `Golden Besan Ladoo Festive Platter _ OK _ P.jpg`
3. **Sesame / Til Ladoo (1 photo):**
   * `Festive Sesame Ladoo Pyramid on Gold Plate _ OK _ P.jpg` *(confirm if Dink Laddu or separate Til Ladoo)*
4. **Coconut Ladoo (2 photos):**
   * `Golden Coconut Laddu Festive Platter _ OK _ P.jpg`
   * `Golden Coconut Ladoo Platter with Nuts _ OK.png` *(no `_ P.jpg` copy)*
5. **Ghatiya Mixture (1 photo):**
   * `Golden Platter of Ghatiya Mixture _ OK _ P.jpg`

### 5.2 Box Images in `public/Mithera _ Box Images/`
* **65 JPEG files:** `Edite Box Images _ 01.jpg` through `Edite Box Images _ 66.jpg` *(note: `_ 06.jpg` is missing)*.
* **Resolution & Size:** `5100 × 5100 px`, `~2.0 MB – 8.4 MB` each.
* **Action Needed:** Visually review and tag each numbered box image to products (for the Product Detail page gallery shot #2) or to **Mithai Boxes / Gift Hampers** before uploading, and resize/compress to `1200 × 1200 px` (or `1200 × 600 px` for `/gifting`).

### 5.3 Existing Live Sanity Products vs. New `productlist.txt`
Currently, Sanity CMS holds 12 sample products:
* **In both:** *Kaju Katli* (currently ₹650 / 500g vs ₹500 / 500g in `productlist.txt`), *Dry Fruit Halwa* (currently ₹550 / 500g vs ₹400 / 500g), *Choco Chip Cookies* (currently ₹250 / 6 pcs vs ₹200 / 500g), *Malai Barfi*, *Mava Barfi*, *Peda*, *Karachi Halwa*.
* **In Sanity ONLY (not in `productlist.txt`):** *Butter Croissant*, *Sourdough Bread*, *Almond Biscotti*, *Signature Sweet Box*, *Festive Grand Hamper*.

---

## 6. Next Implementation Notes (Before Updating Code & Sanity)

1. **Multi-Weight Pricing Support in Code & Sanity:**
   Currently [`sanity/schemas/product.ts`](file:///d:/Work/Mithera%20Sweets/Website-2.0/acctle/sanity/schemas/product.ts#L21-L91) and [`src/pages/product/[slug].astro`](file:///d:/Work/Mithera%20Sweets/Website-2.0/acctle/src/pages/product/[slug].astro#L178-L207) only support a **single** `price` and **single** `weight` field. To display `1 kg`, `500 g`, and `250 g` selectable options with dynamic price switching (and `1 pc` for Bengali Sweets), the Sanity product schema and product page/card components will need a `variants` array (e.g., `[{ label: '1 kg', price: 1000 }, { label: '500 g', price: 500 }, { label: '250 g', price: 250 }]`).
2. **Category Alignment in `ShopFilter.tsx` & Sanity:**
   [`ShopFilter.tsx`](file:///d:/Work/Mithera%20Sweets/Website-2.0/acctle/src/components/react/ShopFilter.tsx#L7-L9) currently hardcodes `masterCategories` (`Indian Sweets`, `Mithai Boxes`, `Bakery Items`, `Cookies & Biscuits`, `Puffs & Savouries`, `Gift Hampers`) while [`sanity/schemas/product.ts`](file:///d:/Work/Mithera%20Sweets/Website-2.0/acctle/sanity/schemas/product.ts#L32-L57) has 24 options (`Dry Fruit Sweets`, `Pure Milk Barfi`, `Peda's`, `Ladu`, `Halwa's`, `Bengali Sweets`, `Cookies`, `Namkeen`, etc.). Standardize the category list across Sanity, Home Category cards, and `ShopFilter.tsx` before bulk import.
