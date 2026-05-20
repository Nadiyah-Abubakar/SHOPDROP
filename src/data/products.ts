export type Gender = "Men" | "Women" | "Kids" | "Unisex";
export type AgeGroup = "Adult" | "Teen" | "Kids";

export interface Product {
  id: number;
  name: string;
  slug: string;
  category: string;
  gender: Gender;
  ageGroup: AgeGroup;
  price: number;
  originalPrice: number | null;
  badge: "Sale" | "New" | "Best Seller" | null;
  rating: number;
  reviewCount: number;
  stock: number;
  inStock: boolean;
  colors: string[];
  sizes: string[];
  image: string;
  description: string;
  featured: boolean;
}

export const categories = ["Bags", "Clothing", "Accessories", "Footwear", "Home", "Modest Wear"];
export const genders: Gender[] = ["Men", "Women", "Kids", "Unisex"];
export const ageGroups: AgeGroup[] = ["Adult", "Teen", "Kids"];

export const promoCodes: Record<string, number> = {
  SAVE10: 10,
  WELCOME15: 15,
  SHOPDROP20: 20,
};

export const products: Product[] = [
  // ── Existing Products (updated with gender/age) ──────────────────────
  {
    id: 1, name: "Classic Canvas Tote", slug: "classic-canvas-tote", category: "Bags",
    gender: "Unisex", ageGroup: "Adult",
    price: 34.99, originalPrice: 49.99, badge: "Sale", rating: 4.6, reviewCount: 128,
    stock: 14, inStock: true, colors: ["Natural", "Black", "Olive"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&h=600&fit=crop",
    description: "A roomy everyday tote crafted from durable cotton canvas. Perfect for groceries, books, or daily essentials.", featured: true,
  },
  {
    id: 2, name: "Leather Crossbody Bag", slug: "leather-crossbody", category: "Bags",
    gender: "Women", ageGroup: "Adult",
    price: 89.99, originalPrice: null, badge: "New", rating: 4.8, reviewCount: 64,
    stock: 8, inStock: true, colors: ["Tan", "Black"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop",
    description: "Sleek and minimal crossbody in genuine leather. Adjustable strap with antique brass hardware.", featured: true,
  },
  {
    id: 3, name: "Oversized Linen Shirt", slug: "oversized-linen-shirt", category: "Clothing",
    gender: "Men", ageGroup: "Adult",
    price: 54.99, originalPrice: null, badge: "New", rating: 4.5, reviewCount: 92,
    stock: 22, inStock: true, colors: ["White", "Sky Blue", "Sand"], sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
    description: "Relaxed-fit linen shirt in breathable fabric. Perfect for warm weather and casual weekends.", featured: true,
  },
  {
    id: 4, name: "Minimalist Watch", slug: "minimalist-watch", category: "Accessories",
    gender: "Unisex", ageGroup: "Adult",
    price: 129.99, originalPrice: 159.99, badge: "Sale", rating: 4.9, reviewCount: 256,
    stock: 5, inStock: true, colors: ["Silver", "Gold", "Rose Gold"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=600&fit=crop",
    description: "Clean dial, sapphire crystal, Japanese quartz movement. Timeless elegance for any occasion.", featured: true,
  },
  {
    id: 5, name: "Retro Running Sneakers", slug: "retro-running-sneakers", category: "Footwear",
    gender: "Unisex", ageGroup: "Adult",
    price: 79.99, originalPrice: null, badge: "Best Seller", rating: 4.7, reviewCount: 341,
    stock: 18, inStock: true, colors: ["White/Navy", "Grey/Red", "Black"], sizes: ["7", "8", "9", "10", "11", "12"],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
    description: "Vintage-inspired runners with modern comfort cushioning. Suede and mesh upper.", featured: true,
  },
  {
    id: 6, name: "Ceramic Pour-Over Set", slug: "ceramic-pour-over-set", category: "Home",
    gender: "Unisex", ageGroup: "Adult",
    price: 44.99, originalPrice: null, badge: null, rating: 4.4, reviewCount: 76,
    stock: 30, inStock: true, colors: ["Matte White", "Charcoal"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop",
    description: "Handcrafted ceramic dripper with matching carafe. Brew the perfect cup every morning.", featured: false,
  },
  {
    id: 7, name: "Wool Blend Beanie", slug: "wool-blend-beanie", category: "Accessories",
    gender: "Unisex", ageGroup: "Adult",
    price: 24.99, originalPrice: null, badge: null, rating: 4.3, reviewCount: 45,
    stock: 50, inStock: true, colors: ["Charcoal", "Burgundy", "Forest Green"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&h=600&fit=crop",
    description: "Cozy ribbed beanie in a soft wool-acrylic blend. Unisex fit with a cuffed brim.", featured: false,
  },
  {
    id: 8, name: "Cotton Crew Socks (3-Pack)", slug: "cotton-crew-socks", category: "Clothing",
    gender: "Unisex", ageGroup: "Adult",
    price: 18.99, originalPrice: 24.99, badge: "Sale", rating: 4.2, reviewCount: 198,
    stock: 60, inStock: true, colors: ["Mixed Neutrals", "Mixed Brights"], sizes: ["S/M", "L/XL"],
    image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600&h=600&fit=crop",
    description: "Everyday essentials in combed cotton with reinforced heels and toes.", featured: true,
  },
  {
    id: 9, name: "Scented Soy Candle", slug: "scented-soy-candle", category: "Home",
    gender: "Unisex", ageGroup: "Adult",
    price: 28.99, originalPrice: null, badge: "Best Seller", rating: 4.8, reviewCount: 312,
    stock: 25, inStock: true, colors: ["Vanilla Oak", "Lavender Sage", "Citrus Bloom"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1643717714079-b5c739c1e420?w=600&h=600&fit=crop",
    description: "Hand-poured soy wax candle in a reusable ceramic vessel. 50+ hours burn time.", featured: true,
  },
  {
    id: 10, name: "Slim Fit Chinos", slug: "slim-fit-chinos", category: "Clothing",
    gender: "Men", ageGroup: "Adult",
    price: 64.99, originalPrice: null, badge: null, rating: 4.5, reviewCount: 167,
    stock: 15, inStock: true, colors: ["Khaki", "Navy", "Olive", "Stone"], sizes: ["28", "30", "32", "34", "36"],
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=600&fit=crop",
    description: "Tailored cotton chinos with a modern slim silhouette. Comfortable stretch fabric.", featured: false,
  },
  {
    id: 11, name: "Leather Chelsea Boots", slug: "leather-chelsea-boots", category: "Footwear",
    gender: "Men", ageGroup: "Adult",
    price: 149.99, originalPrice: 189.99, badge: "Sale", rating: 4.7, reviewCount: 89,
    stock: 7, inStock: true, colors: ["Black", "Brown"], sizes: ["8", "9", "10", "11", "12"],
    image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600&h=600&fit=crop",
    description: "Classic pull-on Chelsea boots in full-grain leather. Goodyear-welted for durability.", featured: true,
  },
  {
    id: 12, name: "Woven Throw Blanket", slug: "woven-throw-blanket", category: "Home",
    gender: "Unisex", ageGroup: "Adult",
    price: 59.99, originalPrice: null, badge: "New", rating: 4.6, reviewCount: 54,
    stock: 12, inStock: true, colors: ["Cream", "Terracotta", "Indigo"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1600369672770-985fd30004eb?w=600&h=600&fit=crop",
    description: "Artisan-woven blanket in 100% recycled cotton. Perfect for the sofa or bedroom.", featured: false,
  },
  {
    id: 13, name: "Polarized Sunglasses", slug: "polarized-sunglasses", category: "Accessories",
    gender: "Unisex", ageGroup: "Adult",
    price: 45.99, originalPrice: null, badge: null, rating: 4.4, reviewCount: 132,
    stock: 35, inStock: true, colors: ["Tortoise", "Matte Black", "Clear"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=600&fit=crop",
    description: "UV400 polarized lenses in lightweight acetate frames. Classic wayfarer shape.", featured: false,
  },
  {
    id: 14, name: "Organic Cotton T-Shirt", slug: "organic-cotton-tee", category: "Clothing",
    gender: "Unisex", ageGroup: "Adult",
    price: 29.99, originalPrice: null, badge: null, rating: 4.3, reviewCount: 220,
    stock: 40, inStock: true, colors: ["White", "Black", "Heather Grey", "Navy"], sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
    description: "Everyday essential in GOTS-certified organic cotton. Relaxed fit, pre-shrunk.", featured: false,
  },
  {
    id: 15, name: "Minimalist Backpack", slug: "minimalist-backpack", category: "Bags",
    gender: "Unisex", ageGroup: "Adult",
    price: 74.99, originalPrice: null, badge: null, rating: 4.6, reviewCount: 95,
    stock: 11, inStock: true, colors: ["Black", "Olive", "Stone"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
    description: "Sleek urban backpack with padded laptop sleeve. Water-resistant nylon construction.", featured: false,
  },
  {
    id: 16, name: "Stoneware Mug Set", slug: "stoneware-mug-set", category: "Home",
    gender: "Unisex", ageGroup: "Adult",
    price: 38.99, originalPrice: 48.99, badge: "Sale", rating: 4.5, reviewCount: 88,
    stock: 20, inStock: true, colors: ["Earth Tones", "Ocean Blue"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&h=600&fit=crop",
    description: "Set of 4 handmade stoneware mugs. Dishwasher and microwave safe. Each piece is unique.", featured: false,
  },

  // ── Women's Clothing ─────────────────────────────────────────────────
  {
    id: 17, name: "Wrap Midi Dress", slug: "wrap-midi-dress", category: "Clothing",
    gender: "Women", ageGroup: "Adult",
    price: 78.99, originalPrice: null, badge: "New", rating: 4.7, reviewCount: 73,
    stock: 16, inStock: true, colors: ["Emerald", "Black", "Rust"], sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=600&fit=crop",
    description: "Flattering wrap silhouette in flowing crepe fabric. Perfect for work or weekend brunch.", featured: true,
  },
  {
    id: 18, name: "High-Rise Wide Leg Jeans", slug: "high-rise-wide-leg-jeans", category: "Clothing",
    gender: "Women", ageGroup: "Adult",
    price: 69.99, originalPrice: 89.99, badge: "Sale", rating: 4.6, reviewCount: 145,
    stock: 20, inStock: true, colors: ["Light Wash", "Dark Indigo"], sizes: ["24", "26", "28", "30", "32"],
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=600&fit=crop",
    description: "Retro-inspired wide leg in premium denim. High waist with button fly closure.", featured: true,
  },
  {
    id: 19, name: "Cashmere Blend Cardigan", slug: "cashmere-blend-cardigan", category: "Clothing",
    gender: "Women", ageGroup: "Adult",
    price: 94.99, originalPrice: null, badge: null, rating: 4.8, reviewCount: 62,
    stock: 10, inStock: true, colors: ["Oatmeal", "Blush", "Charcoal"], sizes: ["S", "M", "L"],
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cda3a20?w=600&h=600&fit=crop",
    description: "Luxuriously soft cardigan in a cashmere-wool blend. Relaxed oversized fit.", featured: false,
  },

  // ── Women's Footwear & Accessories ────────────────────────────────────
  {
    id: 21, name: "Leather Ankle Boots", slug: "leather-ankle-boots-women", category: "Footwear",
    gender: "Women", ageGroup: "Adult",
    price: 134.99, originalPrice: 169.99, badge: "Sale", rating: 4.7, reviewCount: 98,
    stock: 9, inStock: true, colors: ["Black", "Cognac"], sizes: ["5", "6", "7", "8", "9", "10"],
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=600&fit=crop",
    description: "Pointed-toe ankle boots with block heel. Genuine leather with side zip closure.", featured: true,
  },
  {
    id: 22, name: "Woven Straw Tote", slug: "woven-straw-tote", category: "Bags",
    gender: "Women", ageGroup: "Adult",
    price: 49.99, originalPrice: null, badge: "Best Seller", rating: 4.5, reviewCount: 176,
    stock: 22, inStock: true, colors: ["Natural", "Black Trim"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop",
    description: "Hand-woven straw tote with leather handles. Spacious interior with linen lining.", featured: false,
  },
  {
    id: 23, name: "Silk Scarf", slug: "silk-scarf", category: "Accessories",
    gender: "Women", ageGroup: "Adult",
    price: 39.99, originalPrice: null, badge: "New", rating: 4.6, reviewCount: 41,
    stock: 30, inStock: true, colors: ["Floral Blue", "Abstract Red", "Geo Print"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=600&fit=crop",
    description: "100% mulberry silk scarf with hand-rolled edges. Versatile as a head wrap or neck tie.", featured: false,
  },

  // ── Men's Clothing ────────────────────────────────────────────────────
  {
    id: 24, name: "Oxford Button-Down Shirt", slug: "oxford-button-down", category: "Clothing",
    gender: "Men", ageGroup: "Adult",
    price: 59.99, originalPrice: null, badge: null, rating: 4.6, reviewCount: 203,
    stock: 25, inStock: true, colors: ["White", "Light Blue", "Pink"], sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=600&fit=crop",
    description: "Classic Oxford cloth button-down in washed cotton. Tailored fit with a soft collar.", featured: false,
  },
  {
    id: 25, name: "Stretch Denim Jeans", slug: "stretch-denim-jeans-men", category: "Clothing",
    gender: "Men", ageGroup: "Adult",
    price: 74.99, originalPrice: null, badge: "Best Seller", rating: 4.7, reviewCount: 289,
    stock: 30, inStock: true, colors: ["Dark Wash", "Mid Wash", "Black"], sizes: ["28", "30", "32", "34", "36", "38"],
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop",
    description: "Slim-straight fit with 2% elastane for all-day comfort. Classic five-pocket styling.", featured: true,
  },
  {
    id: 26, name: "Quilted Bomber Jacket", slug: "quilted-bomber-jacket", category: "Clothing",
    gender: "Men", ageGroup: "Adult",
    price: 119.99, originalPrice: 149.99, badge: "Sale", rating: 4.8, reviewCount: 67,
    stock: 8, inStock: true, colors: ["Black", "Olive", "Navy"], sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1662624080599-dd453fbe6cd0?w=600&h=600&fit=crop",
    description: "Diamond-quilted bomber with ribbed cuffs and hem. Lightweight insulation for transitional weather.", featured: true,
  },
  {
    id: 27, name: "Merino Wool Sweater", slug: "merino-wool-sweater", category: "Clothing",
    gender: "Men", ageGroup: "Adult",
    price: 84.99, originalPrice: null, badge: null, rating: 4.5, reviewCount: 112,
    stock: 14, inStock: true, colors: ["Charcoal", "Navy", "Burgundy"], sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1614975059251-992f11792571?w=600&h=600&fit=crop",
    description: "Fine-gauge merino wool crewneck. Breathable, temperature-regulating, and machine washable.", featured: false,
  },

  // ── Men's Footwear & Accessories ──────────────────────────────────────
  {
    id: 28, name: "Suede Desert Boots", slug: "suede-desert-boots", category: "Footwear",
    gender: "Men", ageGroup: "Adult",
    price: 99.99, originalPrice: null, badge: "New", rating: 4.6, reviewCount: 78,
    stock: 12, inStock: true, colors: ["Sand", "Dark Brown"], sizes: ["8", "9", "10", "11", "12"],
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&h=600&fit=crop",
    description: "Classic Chukka boot in supple suede with crepe sole. Effortless style year-round.", featured: false,
  },
  {
    id: 29, name: "Leather Belt", slug: "leather-belt-men", category: "Accessories",
    gender: "Men", ageGroup: "Adult",
    price: 34.99, originalPrice: null, badge: null, rating: 4.4, reviewCount: 156,
    stock: 40, inStock: true, colors: ["Black", "Brown", "Tan"], sizes: ["30", "32", "34", "36", "38", "40"],
    image: "https://images.unsplash.com/photo-1679759022456-a7eae2257ba2?w=600&h=600&fit=crop",
    description: "Full-grain leather belt with brushed nickel buckle. 35mm width for dress or casual.", featured: false,
  },

  // ── Kids' Clothing ────────────────────────────────────────────────────
  {
    id: 31, name: "Kids Graphic T-Shirt", slug: "kids-graphic-tee", category: "Clothing",
    gender: "Kids", ageGroup: "Kids",
    price: 19.99, originalPrice: null, badge: "New", rating: 4.5, reviewCount: 83,
    stock: 45, inStock: true, colors: ["White", "Yellow", "Sky Blue"], sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y"],
    image: "https://images.unsplash.com/photo-1563773617060-f29607ce70a1?w=600&h=600&fit=crop",
    description: "Fun printed tee in soft organic cotton. Pre-shrunk with taped neck seam.", featured: true,
  },
  {
    id: 32, name: "Kids Denim Overalls", slug: "kids-denim-overalls", category: "Clothing",
    gender: "Kids", ageGroup: "Kids",
    price: 39.99, originalPrice: 49.99, badge: "Sale", rating: 4.7, reviewCount: 56,
    stock: 20, inStock: true, colors: ["Classic Blue", "Light Wash"], sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    image: "https://images.unsplash.com/photo-1543854589-fdd4d3a0d181?w=600&h=600&fit=crop",
    description: "Classic bib overalls in durable denim with adjustable straps and snap buttons.", featured: false,
  },
  {
    id: 33, name: "Kids Puffer Jacket", slug: "kids-puffer-jacket", category: "Clothing",
    gender: "Kids", ageGroup: "Kids",
    price: 54.99, originalPrice: null, badge: "Best Seller", rating: 4.8, reviewCount: 124,
    stock: 15, inStock: true, colors: ["Red", "Navy", "Pink"], sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y"],
    image: "https://images.unsplash.com/photo-1558140275-6b7b7bf2cfa1?w=600&h=600&fit=crop",
    description: "Lightweight puffer with recycled fill. Water-resistant shell with hood and chin guard.", featured: true,
  },
  {
    id: 34, name: "Kids Jogger Pants", slug: "kids-jogger-pants", category: "Clothing",
    gender: "Kids", ageGroup: "Kids",
    price: 24.99, originalPrice: null, badge: null, rating: 4.4, reviewCount: 92,
    stock: 35, inStock: true, colors: ["Grey Marl", "Navy", "Black"], sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y"],
    image: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=600&h=600&fit=crop",
    description: "Soft fleece joggers with elastic waist and cuffed ankles. Perfect for active kids.", featured: false,
  },

  // ── Kids' Footwear & Accessories ──────────────────────────────────────
  {
    id: 35, name: "Kids Velcro Sneakers", slug: "kids-velcro-sneakers", category: "Footwear",
    gender: "Kids", ageGroup: "Kids",
    price: 44.99, originalPrice: null, badge: "New", rating: 4.6, reviewCount: 67,
    stock: 28, inStock: true, colors: ["White/Rainbow", "Navy/Red", "Pink/White"], sizes: ["10C", "11C", "12C", "13C", "1Y", "2Y", "3Y"],
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&h=600&fit=crop",
    description: "Easy-on velcro sneakers with cushioned insole. Lightweight and flexible for growing feet.", featured: false,
  },
  {
    id: 36, name: "Kids Beanie & Mittens Set", slug: "kids-beanie-mittens", category: "Accessories",
    gender: "Kids", ageGroup: "Kids",
    price: 22.99, originalPrice: 29.99, badge: "Sale", rating: 4.3, reviewCount: 48,
    stock: 30, inStock: true, colors: ["Red/White", "Blue/Grey", "Pink/Purple"], sizes: ["S (3-6Y)", "M (7-12Y)"],
    image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&h=600&fit=crop",
    description: "Matching beanie and mittens in cozy fleece-lined knit. Fun patterns kids love.", featured: false,
  },

  // ── Teen / Young Adult ────────────────────────────────────────────────
  {
    id: 38, name: "Cropped Hoodie", slug: "cropped-hoodie", category: "Clothing",
    gender: "Women", ageGroup: "Teen",
    price: 44.99, originalPrice: null, badge: "Best Seller", rating: 4.6, reviewCount: 198,
    stock: 22, inStock: true, colors: ["Lavender", "Black", "Sage"], sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=600&fit=crop",
    description: "Trendy cropped hoodie in heavyweight French terry. Oversized fit with kangaroo pocket.", featured: true,
  },
  {
    id: 39, name: "Cargo Joggers", slug: "cargo-joggers-teen", category: "Clothing",
    gender: "Men", ageGroup: "Teen",
    price: 49.99, originalPrice: null, badge: "New", rating: 4.5, reviewCount: 134,
    stock: 20, inStock: true, colors: ["Black", "Olive", "Stone"], sizes: ["XS", "S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&h=600&fit=crop",
    description: "Utility-inspired joggers with cargo pockets. Elastic waist and tapered leg.", featured: false,
  },
  {
    id: 41, name: "Oversized Graphic Hoodie", slug: "oversized-graphic-hoodie", category: "Clothing",
    gender: "Unisex", ageGroup: "Teen",
    price: 54.99, originalPrice: null, badge: "New", rating: 4.7, reviewCount: 156,
    stock: 18, inStock: true, colors: ["Washed Black", "Cream", "Slate"], sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop",
    description: "Dropped-shoulder hoodie with vintage-style screen print. Heavy 400gsm cotton.", featured: true,
  },
  {
    id: 42, name: "Chain Necklace Set", slug: "chain-necklace-set", category: "Accessories",
    gender: "Unisex", ageGroup: "Teen",
    price: 27.99, originalPrice: null, badge: null, rating: 4.3, reviewCount: 63,
    stock: 40, inStock: true, colors: ["Gold", "Silver"], sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&h=600&fit=crop",
    description: "Layered chain set with 3 different lengths. Tarnish-resistant plating.", featured: false,
  },

  // ── Women's Modest Wear ───────────────────────────────────────────────
  {
    id: 43, name: "Premium Chiffon Hijab", slug: "premium-chiffon-hijab", category: "Modest Wear",
    gender: "Women", ageGroup: "Adult",
    price: 18.99, originalPrice: null, badge: "Best Seller", rating: 4.8, reviewCount: 342,
    stock: 60, inStock: true, colors: ["Black", "Dusty Rose", "Sage", "Mauve", "Navy", "Ivory"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1585728748176-455ac5eed962?w=600&h=600&fit=crop",
    description: "Lightweight premium chiffon hijab with soft finish. Easy to drape and style. Non-slip texture.", featured: true,
  },
  {
    id: 44, name: "Jersey Hijab", slug: "jersey-hijab", category: "Modest Wear",
    gender: "Women", ageGroup: "Adult",
    price: 14.99, originalPrice: null, badge: null, rating: 4.6, reviewCount: 218,
    stock: 80, inStock: true, colors: ["Black", "Charcoal", "Camel", "Burgundy", "Teal"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1640154852340-9de73a0643a8?w=600&h=600&fit=crop",
    description: "Stretchy jersey hijab that stays in place all day. Perfect for everyday wear and active lifestyles.", featured: false,
  },
  {
    id: 45, name: "Silk Satin Hijab", slug: "silk-satin-hijab", category: "Modest Wear",
    gender: "Women", ageGroup: "Adult",
    price: 29.99, originalPrice: null, badge: "New", rating: 4.9, reviewCount: 87,
    stock: 30, inStock: true, colors: ["Champagne", "Emerald", "Royal Blue", "Blush"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1668415397319-2e24cdb438ec?w=600&h=600&fit=crop",
    description: "Luxurious silk satin hijab with elegant drape. Ideal for special occasions and events.", featured: true,
  },
  {
    id: 46, name: "Classic Black Abaya", slug: "classic-black-abaya", category: "Modest Wear",
    gender: "Women", ageGroup: "Adult",
    price: 79.99, originalPrice: null, badge: "Best Seller", rating: 4.8, reviewCount: 276,
    stock: 18, inStock: true, colors: ["Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1750190321796-c749877df841?w=600&h=600&fit=crop",
    description: "Timeless black abaya in flowing premium nida fabric. Elegant closed-front design with subtle embroidery at cuffs.", featured: true,
  },
  {
    id: 47, name: "Open-Front Kimono Abaya", slug: "open-front-kimono-abaya", category: "Modest Wear",
    gender: "Women", ageGroup: "Adult",
    price: 89.99, originalPrice: 109.99, badge: "Sale", rating: 4.7, reviewCount: 134,
    stock: 12, inStock: true, colors: ["Dusty Rose", "Forest Green", "Navy"],
    sizes: ["S/M", "L/XL"],
    image: "https://images.unsplash.com/photo-1752794673830-2106c927fad9?w=600&h=600&fit=crop",
    description: "Modern kimono-style open abaya with wide sleeves. Lightweight fabric perfect for layering.", featured: true,
  },
  {
    id: 48, name: "Embroidered Abaya", slug: "embroidered-abaya", category: "Modest Wear",
    gender: "Women", ageGroup: "Adult",
    price: 119.99, originalPrice: null, badge: "New", rating: 4.9, reviewCount: 62,
    stock: 8, inStock: true, colors: ["Black/Gold", "Navy/Silver"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1762376268273-645db555eaf9?w=600&h=600&fit=crop",
    description: "Stunning hand-embroidered abaya with intricate detailing. Perfect for Eid, weddings, and special gatherings.", featured: false,
  },
  {
    id: 49, name: "Modest Maxi Dress", slug: "modest-maxi-dress", category: "Modest Wear",
    gender: "Women", ageGroup: "Adult",
    price: 64.99, originalPrice: null, badge: null, rating: 4.6, reviewCount: 158,
    stock: 22, inStock: true, colors: ["Olive", "Burgundy", "Teal", "Black"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1571628882121-6944e85cb9f8?w=600&h=600&fit=crop",
    description: "Full-length modest maxi dress with long sleeves and relaxed fit. Wrinkle-resistant travel-friendly fabric.", featured: false,
  },
  {
    id: 50, name: "Modest Long Tunic", slug: "modest-long-tunic", category: "Modest Wear",
    gender: "Women", ageGroup: "Adult",
    price: 44.99, originalPrice: 54.99, badge: "Sale", rating: 4.5, reviewCount: 112,
    stock: 25, inStock: true, colors: ["White", "Blush", "Sage", "Slate"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1766556514106-4692a9b81fc7?w=600&h=600&fit=crop",
    description: "Versatile long tunic top that pairs beautifully with palazzo pants or jeans. Breathable cotton-blend.", featured: false,
  },
  {
    id: 51, name: "Wide-Leg Palazzo Pants", slug: "wide-leg-palazzo-pants", category: "Modest Wear",
    gender: "Women", ageGroup: "Adult",
    price: 39.99, originalPrice: null, badge: null, rating: 4.4, reviewCount: 96,
    stock: 30, inStock: true, colors: ["Black", "Navy", "Cream", "Olive"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=600&fit=crop",
    description: "Flowy wide-leg pants with elastic waist. Modest coverage with effortless elegance.", featured: false,
  },

  // ── Women's Modest Accessories ────────────────────────────────────────
  {
    id: 54, name: "Magnetic Hijab Pins (Set of 8)", slug: "magnetic-hijab-pins", category: "Accessories",
    gender: "Women", ageGroup: "Adult",
    price: 12.99, originalPrice: null, badge: "Best Seller", rating: 4.7, reviewCount: 387,
    stock: 70, inStock: true, colors: ["Gold", "Silver", "Rose Gold", "Mixed"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1573408259889-e93cdd071a21?w=600&h=600&fit=crop",
    description: "Strong magnetic hijab pins that won't snag fabric. Safe, easy to use, and elegant design.", featured: true,
  },
  {
    id: 55, name: "Pearl Hijab Chain", slug: "pearl-hijab-chain", category: "Accessories",
    gender: "Women", ageGroup: "Adult",
    price: 19.99, originalPrice: null, badge: "New", rating: 4.6, reviewCount: 54,
    stock: 35, inStock: true, colors: ["Gold/Pearl", "Silver/Pearl"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1515562141589-67f0d569b832?w=600&h=600&fit=crop",
    description: "Decorative pearl chain accessory for hijab styling. Adds elegance to any look.", featured: false,
  },

  // ── Men's Islamic Wear ────────────────────────────────────────────────
  {
    id: 56, name: "Premium Cotton Thobe", slug: "premium-cotton-thobe", category: "Modest Wear",
    gender: "Men", ageGroup: "Adult",
    price: 69.99, originalPrice: null, badge: "Best Seller", rating: 4.8, reviewCount: 234,
    stock: 20, inStock: true, colors: ["White", "Cream", "Light Grey"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1628250521470-28c1fc54616c?w=600&h=600&fit=crop",
    description: "Classic full-length thobe in premium breathable cotton. Clean-cut collar with button front.", featured: true,
  },
  {
    id: 57, name: "Linen Blend Thobe", slug: "linen-blend-thobe", category: "Modest Wear",
    gender: "Men", ageGroup: "Adult",
    price: 84.99, originalPrice: null, badge: "New", rating: 4.7, reviewCount: 67,
    stock: 14, inStock: true, colors: ["White", "Beige", "Light Blue"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1744551358303-46edae8b374b?w=600&h=600&fit=crop",
    description: "Lightweight linen-cotton blend thobe for warm weather. Mandarin collar with relaxed fit.", featured: false,
  },
  {
    id: 58, name: "Embroidered Jubba", slug: "embroidered-jubba", category: "Modest Wear",
    gender: "Men", ageGroup: "Adult",
    price: 99.99, originalPrice: 129.99, badge: "Sale", rating: 4.9, reviewCount: 89,
    stock: 10, inStock: true, colors: ["White/Gold", "Cream/Silver"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1756412066323-a336d2becc10?w=600&h=600&fit=crop",
    description: "Elegant jubba with ornate embroidery at collar and cuffs. Perfect for Eid and Jummah.", featured: true,
  },
  {
    id: 59, name: "Men's Kufi Cap", slug: "mens-kufi-cap", category: "Accessories",
    gender: "Men", ageGroup: "Adult",
    price: 14.99, originalPrice: null, badge: null, rating: 4.5, reviewCount: 178,
    stock: 45, inStock: true, colors: ["White", "Black", "Brown", "Navy"],
    sizes: ["S/M", "L/XL"],
    image: "https://images.unsplash.com/photo-1585036156261-1e2ac54838b1?w=600&h=600&fit=crop",
    description: "Hand-crocheted kufi prayer cap in breathable cotton. Comfortable fit for daily wear.", featured: false,
  },
  {
    id: 60, name: "Men's Prayer Cap (Taqiyah)", slug: "mens-taqiyah", category: "Accessories",
    gender: "Men", ageGroup: "Adult",
    price: 11.99, originalPrice: null, badge: null, rating: 4.4, reviewCount: 145,
    stock: 55, inStock: true, colors: ["White", "Black", "Cream"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&h=600&fit=crop",
    description: "Lightweight embroidered taqiyah in soft cotton. Comfortable for extended wear during prayers.", featured: false,
  },
  {
    id: 61, name: "Modest Kurta Shirt", slug: "modest-kurta-shirt", category: "Modest Wear",
    gender: "Men", ageGroup: "Adult",
    price: 49.99, originalPrice: null, badge: null, rating: 4.6, reviewCount: 124,
    stock: 20, inStock: true, colors: ["White", "Olive", "Sky Blue", "Stone"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1727835523545-70ee992b5763?w=600&h=600&fit=crop",
    description: "Long-line kurta shirt with mandarin collar. Relaxed fit that pairs with trousers or shalwar.", featured: false,
  },

  // ── Islamic Home & Accessories ────────────────────────────────────────
  {
    id: 62, name: "Velvet Prayer Rug", slug: "velvet-prayer-rug", category: "Home",
    gender: "Unisex", ageGroup: "Adult",
    price: 34.99, originalPrice: null, badge: "Best Seller", rating: 4.8, reviewCount: 312,
    stock: 25, inStock: true, colors: ["Emerald Green", "Navy Blue", "Burgundy", "Teal"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1600814832809-579119f47045?w=600&h=600&fit=crop",
    description: "Plush padded prayer rug with compass indicator. Soft velvet surface with non-slip backing.", featured: true,
  },
  {
    id: 63, name: "Portable Travel Prayer Mat", slug: "travel-prayer-mat", category: "Accessories",
    gender: "Unisex", ageGroup: "Adult",
    price: 24.99, originalPrice: null, badge: "New", rating: 4.6, reviewCount: 89,
    stock: 30, inStock: true, colors: ["Grey", "Navy", "Black"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1589725617374-6d1cd65c8014?w=600&h=600&fit=crop",
    description: "Compact foldable prayer mat with carrying pouch. Waterproof base, perfect for travel and office.", featured: false,
  },
  {
    id: 64, name: "Tasbih Prayer Beads", slug: "tasbih-prayer-beads", category: "Accessories",
    gender: "Unisex", ageGroup: "Adult",
    price: 19.99, originalPrice: null, badge: null, rating: 4.7, reviewCount: 167,
    stock: 40, inStock: true, colors: ["Wooden Natural", "Black Onyx", "White Pearl", "Amber"],
    sizes: ["33 Beads", "99 Beads"],
    image: "https://images.unsplash.com/photo-1762328490563-9b9c300fba3e?w=600&h=600&fit=crop",
    description: "Handcrafted tasbih beads with smooth finish. Available in 33 or 99-bead string with tassel.", featured: false,
  },
  {
    id: 65, name: "Digital Tasbih Counter", slug: "digital-tasbih-counter", category: "Accessories",
    gender: "Unisex", ageGroup: "Adult",
    price: 9.99, originalPrice: null, badge: null, rating: 4.3, reviewCount: 92,
    stock: 50, inStock: true, colors: ["White", "Black", "Green"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1565120130276-dfbd9a7a3ad7?w=600&h=600&fit=crop",
    description: "Compact digital tasbih counter ring. Lightweight with reset button. Great for dhikr on the go.", featured: false,
  },

  // ── Kids' Modest Wear ─────────────────────────────────────────────────
  {
    id: 70, name: "Kids' Prayer Rug", slug: "kids-prayer-rug", category: "Home",
    gender: "Kids", ageGroup: "Kids",
    price: 22.99, originalPrice: null, badge: "New", rating: 4.8, reviewCount: 84,
    stock: 20, inStock: true, colors: ["Rainbow", "Space", "Garden"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1594847915592-2a7ef568e2b6?w=600&h=600&fit=crop",
    description: "Fun illustrated prayer rug for kids with step-by-step prayer guide. Padded and non-slip.", featured: true,
  },

  // ── Teen Modest Wear ──────────────────────────────────────────────────
  {
    id: 71, name: "Teen Sports Hijab", slug: "teen-sports-hijab", category: "Modest Wear",
    gender: "Women", ageGroup: "Teen",
    price: 24.99, originalPrice: null, badge: "Best Seller", rating: 4.8, reviewCount: 189,
    stock: 30, inStock: true, colors: ["Black", "White", "Navy", "Blush"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1708151729075-89f1fc21e19e?w=600&h=600&fit=crop",
    description: "Breathable performance hijab for active teens. Moisture-wicking, quick-dry, and secure fit for sports.", featured: true,
  },

  // ── Additional General Products ───────────────────────────────────────
  {
    id: 75, name: "Leather Card Wallet", slug: "leather-card-wallet", category: "Accessories",
    gender: "Men", ageGroup: "Adult",
    price: 29.99, originalPrice: null, badge: null, rating: 4.6, reviewCount: 198,
    stock: 35, inStock: true, colors: ["Black", "Brown", "Tan"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1601592996763-f05c9c80a7f1?w=600&h=600&fit=crop",
    description: "Slim card wallet in full-grain leather. RFID-blocking with 6 card slots and cash compartment.", featured: false,
  },
  {
    id: 78, name: "Aromatherapy Diffuser", slug: "aromatherapy-diffuser", category: "Home",
    gender: "Unisex", ageGroup: "Adult",
    price: 39.99, originalPrice: null, badge: null, rating: 4.6, reviewCount: 132,
    stock: 15, inStock: true, colors: ["Matte White", "Walnut Wood"],
    sizes: ["One Size"],
    image: "https://images.unsplash.com/photo-1768877460536-92b8092036af?w=600&h=600&fit=crop",
    description: "Ultrasonic essential oil diffuser with LED mood lighting. Auto shut-off and whisper-quiet operation.", featured: false,
  },
];
