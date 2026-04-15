// ============================================
// YOUR OUTFITS — Edit this file to update your store
// ============================================
// To add a new outfit:
//   1. Copy one of the outfit blocks below
//   2. Change the details
//   3. Save the file and push to GitHub
//   4. Vercel will auto-update your site in ~30 seconds
//
// For images: upload your outfit photos anywhere (imgur.com is free)
//   then paste the image URL below
//
// For affiliate links: paste your full affiliate URL in the "link" field
// ============================================

const outfits = [
  {
    id: 1,
    name: "Ami paris",
    vibe: "Smart Casual",
    image: "https://i.postimg.cc/W3hYZLJP/image-4.webp,
    items: [
      {
        name: "Structured Wool Overcoat",
        brand: "Ami",
        price: "400",
        link: "https://www.amiparis.com/en-ie/products/blue-wool-and-cotton-crewneck-ami-de-coeur-sweater-uks859kn0156a116",
        emoji: "🧥",
      },
      {
        name: "Slim Fit Chinos",
        brand: "Reiss",
        price: "£98",
        link: "https://your-affiliate-link.com",
        emoji: "👖",
      },
      {
        name: "Merino Roll Neck",
        brand: "Uniqlo",
        price: "£34.90",
        link: "https://your-affiliate-link.com",
        emoji: "🧶",
      },
      {
        name: "Leather Chelsea Boots",
        brand: "Clarks",
        price: "£120",
        link: "https://your-affiliate-link.com",
        emoji: "👢",
      },
    ],
  },
  {
    id: 2,
    name: "Off-Duty Pro",
    vibe: "Athleisure",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80",
    items: [
      {
        name: "Tech Fleece Hoodie",
        brand: "Nike",
        price: "£109.99",
        link: "https://your-affiliate-link.com",
        emoji: "🏋️",
      },
      {
        name: "Tapered Joggers",
        brand: "Nike",
        price: "£64.99",
        link: "https://your-affiliate-link.com",
        emoji: "👖",
      },
      {
        name: "Air Max 90",
        brand: "Nike",
        price: "£129.99",
        link: "https://your-affiliate-link.com",
        emoji: "👟",
      },
      {
        name: "Crossbody Bag",
        brand: "Trapstar",
        price: "£65",
        link: "https://your-affiliate-link.com",
        emoji: "👜",
      },
    ],
  },
  {
    id: 3,
    name: "Night Mode",
    vibe: "Evening Out",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    items: [
      {
        name: "Black Slim Blazer",
        brand: "Zara",
        price: "£79.99",
        link: "https://your-affiliate-link.com",
        emoji: "🤵",
      },
      {
        name: "Satin Open Collar Shirt",
        brand: "ASOS",
        price: "£35",
        link: "https://your-affiliate-link.com",
        emoji: "👔",
      },
      {
        name: "Tailored Trousers",
        brand: "Reiss",
        price: "£128",
        link: "https://your-affiliate-link.com",
        emoji: "👖",
      },
      {
        name: "Suede Loafers",
        brand: "Office",
        price: "£75",
        link: "https://your-affiliate-link.com",
        emoji: "👞",
      },
    ],
  },
  {
    id: 4,
    name: "Summer Clean",
    vibe: "Warm Weather",
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=600&q=80",
    items: [
      {
        name: "Linen Camp Collar Shirt",
        brand: "Arket",
        price: "£57",
        link: "https://your-affiliate-link.com",
        emoji: "🌴",
      },
      {
        name: "Relaxed Shorts",
        brand: "COS",
        price: "£49",
        link: "https://your-affiliate-link.com",
        emoji: "🩳",
      },
      {
        name: "Retro Sunglasses",
        brand: "Ray-Ban",
        price: "£145",
        link: "https://your-affiliate-link.com",
        emoji: "🕶️",
      },
      {
        name: "Leather Slides",
        brand: "Birkenstock",
        price: "£65",
        link: "https://your-affiliate-link.com",
        emoji: "🩴",
      },
    ],
  },
  {
    id: 5,
    name: "Streetwear Heavy",
    vibe: "Urban Edge",
    image: "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=600&q=80",
    items: [
      {
        name: "Oversized Graphic Tee",
        brand: "Represent",
        price: "£70",
        link: "https://your-affiliate-link.com",
        emoji: "👕",
      },
      {
        name: "Cargo Pants",
        brand: "Corteiz",
        price: "£120",
        link: "https://your-affiliate-link.com",
        emoji: "👖",
      },
      {
        name: "Dunk Low",
        brand: "Nike",
        price: "£109.99",
        link: "https://your-affiliate-link.com",
        emoji: "👟",
      },
      {
        name: "Beanie",
        brand: "Stüssy",
        price: "£35",
        link: "https://your-affiliate-link.com",
        emoji: "🧢",
      },
    ],
  },
  {
    id: 6,
    name: "Boardroom Ready",
    vibe: "Business",
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80",
    items: [
      {
        name: "Navy Two-Piece Suit",
        brand: "Charles Tyrwhitt",
        price: "£299",
        link: "https://your-affiliate-link.com",
        emoji: "👔",
      },
      {
        name: "White Oxford Shirt",
        brand: "T.M. Lewin",
        price: "£39.95",
        link: "https://your-affiliate-link.com",
        emoji: "👕",
      },
      {
        name: "Silk Tie",
        brand: "Reiss",
        price: "£55",
        link: "https://your-affiliate-link.com",
        emoji: "👔",
      },
      {
        name: "Derby Shoes",
        brand: "Loake",
        price: "£195",
        link: "https://your-affiliate-link.com",
        emoji: "👞",
      },
    ],
  },
];

export default outfits;
