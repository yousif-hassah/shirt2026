export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  categorySlug: string;
  image: string; // asset key, data URL, or absolute URL
  images?: string[];
  description: string;
  stock: number;
  tag: string;
  sizes?: string[];
  colors?: string[];
  custom?: boolean;
}

// We'll import images in components; here we use identifiers
export const products: Product[] = [
  {
    id: "7",
    name: "Icon Carhartt Beanie",
    price: 40,
    category: "Apparel",
    categorySlug: "apparel",
    image: "product-beanie",
    description: "Classic ribbed knit beanie in heather grey. One size fits all. Acrylic blend for warmth and shape retention.",
    stock: 45,
    tag: "CLASSICS",
  },
  {
    id: "1",
    name: "Logo Sweatshirt",
    price: 60,
    category: "Apparel",
    categorySlug: "apparel",
    image: "hero-blue",
    description: "Premium heavyweight crewneck sweatshirt with embroidered logo. Made from 100% organic cotton fleece for ultimate comfort and durability.",
    stock: 25,
    tag: "CLASSICS",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Blue"],
  },
  {
    id: "2",
    name: "Icon Hoodie",
    price: 66,
    category: "Apparel",
    categorySlug: "apparel",
    image: "product-hoodie",
    description: "Oversized fit hoodie in cream colorway. Features kangaroo pocket and adjustable drawstring hood. Premium French terry construction.",
    stock: 18,
    tag: "CLASSICS",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cream", "Black"],
  },
  {
    id: "3",
    name: "Icon Long Sleeve",
    price: 45,
    category: "Apparel",
    categorySlug: "apparel",
    image: "product-longsleeve",
    description: "Relaxed fit long sleeve tee in washed black. Heavyweight 240gsm cotton with ribbed cuffs. Screen-printed logo detail.",
    stock: 30,
    tag: "CLASSICS",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black"],
  },
  {
    id: "4",
    name: "Container Baggu Tote",
    price: 55,
    category: "Accessories",
    categorySlug: "accessories",
    image: "product-tote",
    description: "Large capacity canvas tote bag in black. Reinforced stitching, internal pocket, and custom woven label. Perfect for daily carry.",
    stock: 40,
    tag: "CLASSICS",
  },
  {
    id: "5",
    name: "Container Travel Tumbler",
    price: 45,
    category: "Accessories",
    categorySlug: "accessories",
    image: "product-tumbler",
    description: "Double-walled insulated travel tumbler. Keeps drinks hot 12hrs, cold 24hrs. Matte black finish with engraved logo.",
    stock: 35,
    tag: "CLASSICS",
  },
  {
    id: "6",
    name: "Grid Nalgene Bottle",
    price: 22,
    category: "Accessories",
    categorySlug: "accessories",
    image: "product-bottle",
    description: "Clear BPA-free water bottle with custom geometric print. 32oz capacity, wide mouth, leak-proof cap.",
    stock: 50,
    tag: "CLASSICS",
  },
];
