import type { Product } from "@/lib/store";

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 59.99,
    originalPrice: 89.99,
    discount: 33,
    rating: 4.5,
    reviews: 234,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&h=900&fit=crop",
    badge: "Best Seller",
    category: "Electronics",
    description:
      "Immersive over-ear audio with deep bass, ultra-clear calls, and all-day comfort for music, work, and travel.",
    highlights: [
      "Active noise cancellation with transparency mode",
      "Up to 38-hour battery life with fast USB-C charging",
      "Bluetooth 5.3 dual-device pairing",
      "Foldable premium frame with memory foam cushions",
    ],
    colors: ["#111827", "#e5e7eb", "#0f766e"],
    stock: 48,
    eta: "Delivers in 2-3 business days",
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 129.99,
    originalPrice: 199.99,
    discount: 35,
    rating: 4.7,
    reviews: 189,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&h=900&fit=crop",
    badge: "New",
    category: "Electronics",
    description:
      "A polished smartwatch that tracks wellness, activity, sleep, and productivity with a bright always-on display.",
    highlights: [
      "1.91-inch AMOLED with adaptive brightness",
      "Heart-rate, SpO2, sleep, and stress monitoring",
      "120+ sport modes with GPS route sync",
      "Smart notifications and voice assistant support",
    ],
    colors: ["#0f172a", "#475569", "#e2e8f0"],
    stock: 36,
    eta: "Delivers tomorrow in metro cities",
  },
  {
    id: 3,
    name: "Running Sneakers",
    price: 49.99,
    originalPrice: 79.99,
    discount: 38,
    rating: 4.3,
    reviews: 456,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&h=900&fit=crop",
    category: "Fashion",
    description:
      "Lightweight performance sneakers built for daily runs, gym sessions, and long commutes with balanced cushioning.",
    highlights: [
      "Breathable engineered mesh upper",
      "Shock-absorbing midsole with rebound foam",
      "Non-slip rubber outsole for urban grip",
      "Odor-control lining and ergonomic heel cup",
    ],
    colors: ["#111827", "#dc2626", "#f1f5f9"],
    stock: 64,
    eta: "Delivers in 1-2 business days",
  },
  {
    id: 4,
    name: "Premium Backpack",
    price: 39.99,
    originalPrice: 59.99,
    discount: 33,
    rating: 4.6,
    reviews: 312,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&h=900&fit=crop",
    badge: "Sale",
    category: "Fashion",
    description:
      "A structured urban backpack with laptop protection, hidden pockets, and travel-ready durability.",
    highlights: [
      "Water-resistant recycled fabric body",
      "Padded 16-inch laptop compartment",
      "Anti-theft zipper pocket and cable port",
      "Ergonomic back panel and shoulder straps",
    ],
    colors: ["#1f2937", "#0ea5e9", "#f59e0b"],
    stock: 28,
    eta: "Delivers in 2 business days",
  },
  {
    id: 5,
    name: "Portable Bluetooth Speaker",
    price: 34.99,
    originalPrice: 54.99,
    discount: 36,
    rating: 4.4,
    reviews: 178,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900&h=900&fit=crop",
    category: "Electronics",
    description:
      "Room-filling sound from a pocket-sized speaker with rich bass tuning and true wireless stereo pairing.",
    highlights: [
      "IPX7 water resistance for outdoor use",
      "12-hour battery with quick charge",
      "Stereo pair mode for surround effect",
      "Integrated mic for hands-free calls",
    ],
    colors: ["#111827", "#2563eb", "#14b8a6"],
    stock: 52,
    eta: "Delivers in 3 business days",
  },
  {
    id: 6,
    name: "Organic Face Cream",
    price: 24.99,
    originalPrice: 39.99,
    discount: 38,
    rating: 4.8,
    reviews: 567,
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=900&h=900&fit=crop",
    badge: "Best Seller",
    category: "Beauty",
    description:
      "Hydrating daily moisturizer infused with botanical extracts to brighten skin tone and improve texture.",
    highlights: [
      "Niacinamide and hyaluronic acid blend",
      "Dermatologist tested, non-comedogenic",
      "No parabens, silicones, or mineral oils",
      "Visible glow improvement in 2 weeks",
    ],
    colors: ["#f8fafc", "#f59e0b", "#fb7185"],
    stock: 73,
    eta: "Delivers in 1 business day",
  },
  {
    id: 7,
    name: "Stainless Steel Water Bottle",
    price: 19.99,
    originalPrice: 29.99,
    discount: 33,
    rating: 4.5,
    reviews: 890,
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900&h=900&fit=crop",
    category: "Home & Kitchen",
    description:
      "Vacuum-insulated bottle that keeps drinks cold for 24 hours or hot for 12 hours with leak-proof confidence.",
    highlights: [
      "Double-wall stainless steel insulation",
      "Sweat-free exterior and soft-touch grip",
      "Leak-proof cap with carrying loop",
      "BPA-free and dishwasher safe",
    ],
    colors: ["#0f172a", "#10b981", "#f97316"],
    stock: 95,
    eta: "Delivers in 2 business days",
  },
  {
    id: 8,
    name: "Fitness Resistance Bands",
    price: 14.99,
    originalPrice: 24.99,
    discount: 40,
    rating: 4.2,
    reviews: 234,
    image:
      "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=900&h=900&fit=crop",
    badge: "Sale",
    category: "Sports",
    description:
      "A complete training band kit for home workouts, mobility drills, and rehabilitation sessions.",
    highlights: [
      "5 resistance levels from light to heavy",
      "Natural latex with anti-snap weave",
      "Door anchor, handles, and ankle straps included",
      "Compact carry pouch for travel workouts",
    ],
    colors: ["#a855f7", "#0ea5e9", "#22c55e"],
    stock: 140,
    eta: "Delivers in 2-4 business days",
  },
];

export const categories = [
  {
    name: "Electronics",
    icon: "headphones",
    count: 245,
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=300&fit=crop",
  },
  {
    name: "Fashion",
    icon: "shirt",
    count: 389,
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=300&fit=crop",
  },
  {
    name: "Home & Kitchen",
    icon: "home",
    count: 156,
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop",
  },
  {
    name: "Beauty",
    icon: "sparkles",
    count: 198,
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop",
  },
  {
    name: "Sports",
    icon: "dumbbell",
    count: 134,
    image:
      "https://images.unsplash.com/photo-1461896836934-bd45ba46ba25?w=300&h=300&fit=crop",
  },
  {
    name: "Toys & Games",
    icon: "gamepad-2",
    count: 87,
    image:
      "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=300&h=300&fit=crop",
  },
];

export function getProductById(id: number) {
  return products.find((product) => product.id === id);
}