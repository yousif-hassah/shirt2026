// Image map for product references
import heroBlue from "@/assets/hero-blue.jpg";
import heroBlack from "@/assets/hero-black.jpg";
import productBeanie from "@/assets/product-beanie.jpg";
import productHoodie from "@/assets/product-hoodie.jpg";
import productLongsleeve from "@/assets/product-longsleeve.jpg";
import productTote from "@/assets/product-tote.jpg";
import productTumbler from "@/assets/product-tumbler.jpg";
import productBottle from "@/assets/product-bottle.jpg";
import promoBanner from "@/assets/promo-banner.jpg";

export const imageMap: Record<string, string> = {
  "hero-blue": heroBlue,
  "hero-black": heroBlack,
  "product-beanie": productBeanie,
  "product-hoodie": productHoodie,
  "product-longsleeve": productLongsleeve,
  "product-tote": productTote,
  "product-tumbler": productTumbler,
  "product-bottle": productBottle,
  "promo-banner": promoBanner,
};

export const getImage = (key: string): string => {
  if (!key) return "";
  if (key.startsWith("data:") || key.startsWith("http") || key.startsWith("/")) {
    return key;
  }
  return imageMap[key] || "";
};

