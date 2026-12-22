/**
 * VAATCO Static Data Store
 * Used while backend/database integration is disabled (static mode).
 * Edit this file to add, update, or remove Gallery images, Products, Dealers, or Blogs.
 */

window.VAATCO_STATIC_DATA = {
  gallery: [
    "sticker/sticker1.jpeg",
    "sticker/sticker2.jpeg",
    "sticker/sticker3.jpeg",
    "sticker/sticker4.jpeg",
  ],

  products: [
    {
      _id: "prod-1",
      name: "Micro off",
      shortDescription:
        "A newly designed biodegradable powder formula for harmful microorganisms in aquaculture ponds.",
      description: `A newly designed powder formula for harmful microorganism

Key Ingredients (Per 100gm):
1. Dodecyl Dimethyl Benzal Ammonium Chloride - 40%
2. Cetylpyridinium Chloride - 2%
3. Glutaraldehyde - 15%

Function:
* Immediate germicidal activity against gram positive and gram negative bacteria, algae, fungus and some viruses.
* 100% biodegradable and environment friendly.
* Designed to perform in hard water & reduce ammonia level.
* Designed to work effectively in a wide pH range.
* Reduces the mortality rate of fingerlings during early stages.

Dosage & Administration:
* Prevention: 1 gm / decimal for 3-5 feet water depth
* Treatment: 2-3 gm / decimal for 3-5 feet water depth

Origin: Germany

Pack Size: 100gm & 50gm`,
      images: ["ProductImage/micro_off_sample_image.jpg"],
      isActive: true,
      isFeatured: true,
      createdAt: "2025-08-26T00:00:00.000Z",
    },
    {
      _id: "prod-2",
      name: "Acetaminophen",
      shortDescription:
        "Veterinary-grade fever reducer and analgesic formulation for livestock and poultry care.",
      description: `Widely used pain reliever and fever reducer.

Key Ingredients:
* Paracetamol

Function:
* Reduces fever and relieves mild to moderate pain.

Dosage & Administration:
* As directed by a registered veterinarian / physician.

Origin: Bangladesh

Pack Size: 25 kg`,
      images: [],
      isActive: true,
      isFeatured: false,
      createdAt: "2025-08-26T00:00:00.000Z",
    },
    {
      _id: "prod-3",
      name: "Ascorbic Acid",
      shortDescription:
        "Essential Vitamin C supplement supporting immunity, stress resistance, and healthy growth.",
      description: `Vitamin C, essential for growth and repair of tissues.

Key Ingredients:
* L-Ascorbic Acid

Function:
* Boosts immune system and acts as a powerful antioxidant.
* Helps reduce stress in fish, shrimp, and livestock during seasonal changes.

Dosage & Administration:
* As directed by a registered veterinarian / aquaculture specialist.

Origin: Bangladesh

Pack Size: 25 kg`,
      images: [],
      isActive: true,
      isFeatured: false,
      createdAt: "2025-08-26T00:00:00.000Z",
    },
  ],

  dealers: [
    {
      _id: "dealer-1",
      district: "Dhaka",
      name: "Abu Rayhan",
      shop: "Rayhans Aqua Care",
      location: "DIT project, Merul Badda",
      contact: "01700000001",
      isFeatured: true,
    },
    {
      _id: "dealer-2",
      district: "Chittagong",
      name: "Rizwan Rifat",
      shop: "Marine Fish Center",
      location: "Agrabad, Chittagong",
      contact: "01700000002",
      isFeatured: true,
    },
    {
      _id: "dealer-3",
      district: "Khulna",
      name: "Ali Haider",
      shop: "Shrimp Farmers Hub",
      location: "Sonadanga, Khulna",
      contact: "01700000003",
      isFeatured: true,
    },
    {
      _id: "dealer-4",
      district: "Sylhet",
      name: "Rakib Hassan",
      shop: "Tea Garden Fish Farm",
      location: "Zindabazar, Zindabazar Market, Sylhet",
      contact: "01700000004",
      isFeatured: false,
    },
    {
      _id: "dealer-5",
      district: "Rajshahi",
      name: "Mainul Islam",
      shop: "Silk City Aqua",
      location: "Shaheb Bazar, Rajshahi",
      contact: "01700000005",
      isFeatured: false,
    },
    {
      _id: "dealer-6",
      district: "Barisal",
      name: "Ali Abdullah",
      shop: "Coastal Fish Solutions",
      location: "Band Road, Barisal",
      contact: "01700000006",
      isFeatured: false,
    },
    {
      _id: "dealer-7",
      district: "Rangpur",
      name: "Karim Rahman",
      shop: "Highland Aqua Center",
      location: "Station Road, Rangpur",
      contact: "01700000007",
      isFeatured: false,
    },
    {
      _id: "dealer-8",
      district: "Mymensingh",
      name: "Rubel Ahmed",
      shop: "River Valley Fish Farm",
      location: "Charpara, Mymensingh",
      contact: "01700000008",
      isFeatured: false,
    },
    {
      _id: "dealer-9",
      district: "Comilla",
      name: "Nasir Uddin",
      shop: "Comilla Aqua Store",
      location: "Kandirpar, Comilla",
      contact: "01700000009",
      isFeatured: false,
    },
    {
      _id: "dealer-10",
      district: "Dhaka",
      name: "Shahidul Islam",
      shop: "Capital Fish Market",
      location: "Gulshan-2, Dhaka",
      contact: "01700000010",
      isFeatured: false,
    },
    {
      _id: "dealer-11",
      district: "Dhaka",
      name: "Rafiqul Alam",
      shop: "Modern Aqua Solutions",
      location: "Dhanmondi, Dhaka",
      contact: "01700000011",
      isFeatured: false,
    },
    {
      _id: "dealer-12",
      district: "Chittagong",
      name: "Mohammad Hasan",
      shop: "Port City Fisheries",
      location: "Nasirabad, Chittagong",
      contact: "01700000012",
      isFeatured: false,
    },
    {
      _id: "dealer-13",
      district: "Chittagong",
      name: "Abdul Karim",
      shop: "Bay View Aquaculture",
      location: "Hathazari, Chittagong",
      contact: "01700000013",
      isFeatured: false,
    },
    {
      _id: "dealer-14",
      district: "Khulna",
      name: "Aminur Rahman",
      shop: "Sundarbans Aqua Farm",
      location: "Daulatpur, Khulna",
      contact: "01700000014",
      isFeatured: false,
    },
    {
      _id: "dealer-15",
      district: "Sylhet",
      name: "Mizanur Rahman",
      shop: "Hill Valley Fish Center",
      location: "Amberkhana, Sylhet",
      contact: "01700000015",
      isFeatured: false,
    },
    {
      _id: "dealer-16",
      district: "Rajshahi",
      name: "Jahangir Alam",
      shop: "Padma River Fisheries",
      location: "Boalia, Rajshahi",
      contact: "01700000016",
      isFeatured: false,
    },
    {
      _id: "dealer-17",
      district: "Barisal",
      name: "Shamsul Haque",
      shop: "Delta Aqua Solutions",
      location: "Sadar Road, Barisal",
      contact: "01700000017",
      isFeatured: false,
    },
    {
      _id: "dealer-18",
      district: "Rangpur",
      name: "Fazlur Rahman",
      shop: "Northern Fish Hub",
      location: "Mahiganj, Rangpur",
      contact: "01700000018",
      isFeatured: false,
    },
    {
      _id: "dealer-19",
      district: "Dhaka",
      name: "Mizanur Islam",
      shop: "Elite Aqua Center",
      location: "Uttara, Dhaka",
      contact: "01700000019",
      isFeatured: false,
    },
    {
      _id: "dealer-20",
      district: "Chittagong",
      name: "Delwar Hossain",
      shop: "Coastal Aqua Trade",
      location: "Pahartali, Chittagong",
      contact: "01700000020",
      isFeatured: false,
    },
    {
      _id: "dealer-21",
      district: "Khulna",
      name: "Golam Mostafa",
      shop: "Southwest Fisheries",
      location: "Khalishpur, Khulna",
      contact: "01700000021",
      isFeatured: false,
    },
  ],

  blogs: [
    {
      _id: "blog-1",
      slug: "pond-water-quality-management-guide",
      title: "Essential Pond Water Quality Management for Healthy Fish Farming",
      excerpt:
        "Learn how maintaining optimal pH, dissolved oxygen, and low ammonia levels prevents disease outbreaks and improves fish growth rates.",
      content: `Maintaining clean, well-balanced pond water is the single most important factor in successful aquaculture across Bangladesh. Poor water quality causes stress, slows growth, and opens the door to bacterial and fungal infections.

Key Water Parameters to Monitor Weekly:
1. pH Level: Keep pond water between 7.5 and 8.5 for optimal fish metabolism and effective treatment response.
2. Dissolved Oxygen (DO): Maintain above 5 mg/L, especially during early mornings and cloudy days.
3. Ammonia & Nitrite: Accumulating organic waste raises toxic ammonia levels, which directly harms gill tissue and weakens immunity.

Preventive Biosecurity Steps:
Regular pond sanitation with biodegradable, environment-friendly disinfectants helps control harmful bacteria, algae, and fungi without harming fingerlings. Always adjust feeding schedules during seasonal temperature transitions to avoid excess organic buildup at the pond bottom.

At VAATCO Bangladesh Ltd, our aquaculture specialists work directly with farmers nationwide to support sustainable, higher-yield fish and shrimp production.`,
      featuredImage: "group_of_fish_farmer_bd.jpg",
      images: ["group_of_fish_farmer_bd.jpg", "cute-fish-underwater.jpg"],
      tags: ["Aquaculture", "Water Quality", "Fish Farming"],
      author: { name: "VAATCO Research Team" },
      publishDate: "2026-06-10T00:00:00.000Z",
      readTime: 4,
      views: 342,
      isFeatured: true,
    },
    {
      _id: "blog-2",
      slug: "reducing-fingerling-mortality-early-stages",
      title: "Reducing Fingerling Mortality During Early Stocking Stages",
      excerpt:
        "Practical biosecurity, acclimatization, and water conditioning steps to protect fingerlings during their most vulnerable weeks.",
      content: `The first three weeks after stocking fingerlings are critical to the profitability of any aquaculture cycle. Stress during transport, sudden pH or temperature shifts, and opportunistic pathogens are the leading causes of early mortality.

Best Practices for Stocking:
1. Prepare the Pond Early: Clean pond sludge, balance alkalinity, and sanitize pond water before releasing new stock.
2. Gradual Acclimatization: Float transport bags in pond water for 20-30 minutes so temperatures equalize before releasing fingerlings.
3. Targeted Microbial Control: Use a proven broad-spectrum, biodegradable germicide that works reliably even in hard water and across a wide pH range.
4. Immune Support: Supplement starter feed with Vitamin C (Ascorbic Acid) to boost natural stress tolerance and tissue recovery.

Following a disciplined pre-stocking and early-care routine consistently improves survival rates and ensures uniform fish growth throughout the season.`,
      featuredImage: "cute-fish-underwater.jpg",
      images: [
        "cute-fish-underwater.jpg",
        "ProductImage/micro_off_sample_image.jpg",
      ],
      tags: ["Fingerlings", "Biosecurity", "Aquaculture"],
      author: { name: "VAATCO Technical Desk" },
      publishDate: "2026-05-24T00:00:00.000Z",
      readTime: 5,
      views: 278,
      isFeatured: true,
    },
    {
      _id: "blog-3",
      slug: "sustainable-aquaculture-practices-bangladesh",
      title: "Sustainable Aquaculture & Eco-Friendly Agro-Medicine in Bangladesh",
      excerpt:
        "How modern biodegradable formulations help Bangladeshi farmers protect yields while keeping local water ecosystems safe.",
      content: `Bangladesh is one of the world's leading inland aquaculture producers, and long-term growth depends on adopting eco-friendly farm management practices.

Why Biodegradable Formulations Matter:
Conventional harsh chemicals can leave residues in pond soil and disrupt beneficial plankton populations. Modern biodegradable aquaculture health solutions target harmful bacteria, algae, and fungi while breaking down safely in the environment.

Partnering with Farmers Nationwide:
Through our authorized dealer network across Dhaka, Chattogram, Khulna, Sylhet, Rajshahi, Barisal, Rangpur, Mymensingh, and Comilla, VAATCO Bangladesh Ltd delivers reliable technical guidance and quality agro-based health products straight to local farmers.

Visit our Dealers page to connect with an authorized VAATCO partner in your district.`,
      featuredImage: "vaatco-backgroundSel1.jpeg",
      images: ["vaatco-backgroundSel1.jpeg", "vaatco-backgroundSel2.jpeg"],
      tags: ["Sustainability", "Bangladesh", "Agro-Medicine"],
      author: { name: "VAATCO Bangladesh Ltd" },
      publishDate: "2026-05-05T00:00:00.000Z",
      readTime: 4,
      views: 215,
      isFeatured: true,
    },
  ],
};
