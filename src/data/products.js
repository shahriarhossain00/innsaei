const sharedDetails = {
  name: "Innsaei Salicylic Acid Acne Solution Cleanser 250ml",
  description: "Plumps, smooths, oil control",
  volume: "250ml",
  rating: 5,
};

const catalog = [
  {
    slug: "sunscreen",
    image: "/images/homepage/sunscreen.png",
    badge: "New Arrival",
    price: 195,
  },
  {
    slug: "acne-cleanser",
    image: "/images/homepage/acne-cleanser.png",
    badge: "New Arrival",
    price: 812,
  },
  {
    slug: "micellar-water",
    image: "/images/homepage/micellar-water.png",
    badge: "Bestseller",
    price: 571,
  },
  {
    slug: "body-oil",
    image: "/images/homepage/body-oil.png",
    badge: "New Arrival",
    price: 694,
  },
  {
    slug: "low-ph-cleanser",
    image: "/images/product-collections/low-ph-cleanser.png",
    badge: "Bestseller",
    price: 297,
  },
  {
    slug: "niacinamide-serum",
    image: "/images/product-collections/niacinamide-serum.png",
    badge: "New Arrival",
    price: 387,
  },
  {
    slug: "salicylic-serum",
    image: "/images/product-collections/salicylic-serum.png",
    badge: "Bestseller",
    price: 220,
  },
  {
    slug: "sunscreen-2",
    image: "/images/homepage/sunscreen.png",
    badge: "New Arrival",
    price: 517,
  },
  {
    slug: "acne-cleanser-2",
    image: "/images/homepage/acne-cleanser.png",
    badge: "New Arrival",
    price: 812,
  },
];

export const products = catalog.map((product) => ({
  ...sharedDetails,
  ...product,
}));

export function getProduct(slug) {
  return products.find((product) => product.slug === slug);
}
