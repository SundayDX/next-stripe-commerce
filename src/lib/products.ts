export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  details: string;
  price: number;
  currency: "usd";
  image: string;
  gallery: string[];
  badge: string;
  inventory: number;
  rating: number;
  specs: string[];
  highlights: string[];
};

export const products: Product[] = [
  {
    id: "precision-kit",
    name: "Precision Maker Kit",
    category: "Starter bundle",
    description:
      "A compact bundle for small-batch prototyping, packed for creators who care about finish and repeatability.",
    details:
      "A tuned starter bundle for building, measuring, cleaning, and finishing small production runs without piecing together tools from multiple suppliers.",
    price: 14900,
    currency: "usd",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    ],
    badge: "Best value",
    inventory: 18,
    rating: 4.9,
    specs: ["12-piece kit", "Packed in a hard case", "Ships in 1-2 business days"],
    highlights: ["Calibrated measuring tools", "Finishing pads", "Nozzle care set"],
  },
  {
    id: "carbon-filament",
    name: "Carbon Fiber Filament",
    category: "Materials",
    description:
      "Matte, rigid filament for durable parts with a cleaner surface than everyday PLA.",
    details:
      "A low-sheen material for brackets, housings, and presentation prototypes that need more stiffness and cleaner texture.",
    price: 4800,
    currency: "usd",
    image:
      "https://images.unsplash.com/photo-1602524819809-7d8398e46f61?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1602524819809-7d8398e46f61?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=1200&q=80",
    ],
    badge: "Low sheen",
    inventory: 42,
    rating: 4.7,
    specs: ["1kg spool", "1.75mm diameter", "Matte black finish"],
    highlights: ["Rigid feel", "Clean surface texture", "Workshop-ready packaging"],
  },
  {
    id: "calibration-pack",
    name: "Calibration Pack",
    category: "Tools",
    description:
      "Nozzles, gauges, adhesive sheets, and surface tools for keeping production runs consistent.",
    details:
      "A maintenance set designed for quick printer checks, first-layer corrections, and repeatable short-run output.",
    price: 7600,
    currency: "usd",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    ],
    badge: "Maintenance",
    inventory: 27,
    rating: 4.8,
    specs: ["Hardened nozzles", "Steel gauge set", "Reusable build sheets"],
    highlights: ["Faster setup checks", "Surface prep tools", "Compact bench storage"],
  },
  {
    id: "modular-storage-rail",
    name: "Modular Storage Rail",
    category: "Workspace",
    description:
      "Wall-mounted organization for bits, gauges, spools, and the small parts that slow a bench down.",
    details:
      "A clean rail system for keeping daily-use tools visible, reachable, and off the work surface.",
    price: 6200,
    currency: "usd",
    image:
      "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581092787765-e3feb951d987?auto=format&fit=crop&w=1200&q=80",
    ],
    badge: "New",
    inventory: 33,
    rating: 4.6,
    specs: ["24 inch rail", "Six removable bins", "Mounting hardware included"],
    highlights: ["Keeps tools visible", "Fast bin swaps", "Powder-coated rail"],
  },
  {
    id: "micro-sander-set",
    name: "Micro Sander Set",
    category: "Finishing",
    description:
      "Detail sanding blocks and flexible pads for smoothing prototypes without rounding important edges.",
    details:
      "A small-format finishing set for controlled edge work, surface cleanup, and final presentation prep.",
    price: 8400,
    currency: "usd",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1200&q=80",
    ],
    badge: "Fine finish",
    inventory: 21,
    rating: 4.8,
    specs: ["Four sanding profiles", "Five grit levels", "Washable pad set"],
    highlights: ["Controlled edge work", "Reusable pads", "Compact drawer tray"],
  },
  {
    id: "studio-apron",
    name: "Studio Utility Apron",
    category: "Workwear",
    description:
      "A durable apron with structured pockets for tools, markers, calipers, and order notes.",
    details:
      "Built for makers who move between packing, finishing, machine checks, and customer work throughout the day.",
    price: 5800,
    currency: "usd",
    image:
      "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
    ],
    badge: "Daily carry",
    inventory: 15,
    rating: 4.7,
    specs: ["Waxed cotton blend", "Eight structured pockets", "Adjustable cross-back straps"],
    highlights: ["Tool-ready pockets", "Comfortable long shifts", "Easy-clean surface"],
  },
];

export const recommendedCart: CartLineInput[] = [
  { productId: "precision-kit", quantity: 1 },
  { productId: "carbon-filament", quantity: 1 },
];

export const productCategories = Array.from(
  new Set(products.map((product) => product.category)),
);

export type CartLineInput = {
  productId: string;
  quantity: number;
};

export function formatPrice(amount: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount / 100);
}

export function getProduct(productId: string) {
  return products.find((product) => product.id === productId);
}

export function calculateCart(lines: CartLineInput[]) {
  const quantities = new Map<string, number>();

  for (const line of lines) {
    const current = quantities.get(line.productId) ?? 0;
    quantities.set(line.productId, current + Number(line.quantity || 1));
  }

  const normalizedLines = Array.from(quantities.entries()).map(
    ([productId, quantity]) => {
      const product = getProduct(productId);

      if (!product) {
        throw new Error(`Unknown product: ${productId}`);
      }

      const safeQuantity = Math.max(1, Math.min(10, Math.floor(quantity || 1)));
      const subtotal = product.price * safeQuantity;

      return {
        product,
        quantity: safeQuantity,
        subtotal,
      };
    },
  );

  const subtotal = normalizedLines.reduce((sum, line) => sum + line.subtotal, 0);
  const shipping = normalizedLines.length === 0 || subtotal >= 20000 ? 0 : 1200;
  const estimatedTax = Math.round(subtotal * 0.0825);
  const total = subtotal + shipping + estimatedTax;

  return {
    lines: normalizedLines,
    subtotal,
    shipping,
    estimatedTax,
    total,
    currency: "usd" as const,
  };
}

export function getRelatedProducts(productId: string) {
  const product = getProduct(productId);

  if (!product) {
    return products.slice(0, 3);
  }

  return products
    .filter(
      (candidate) =>
        candidate.id !== product.id && candidate.category === product.category,
    )
    .concat(products.filter((candidate) => candidate.id !== product.id))
    .slice(0, 3);
}

export function getCartItemCount(lines: CartLineInput[]) {
  return lines.reduce((sum, line) => sum + Math.max(0, line.quantity || 0), 0);
}
