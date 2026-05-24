import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { getImage } from "@/lib/images";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.35), ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-muted-foreground">
            {product.tag}
          </span>
          <span className="text-sm font-bold text-foreground">${product.price}</span>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-secondary aspect-square mb-3">
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-muted" aria-hidden />
          )}
          <img
            src={getImage(product.image)}
            alt={product.name}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            className={cn(
              "w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105",
              loaded ? "opacity-100" : "opacity-0"
            )}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </div>

        <p className="text-sm font-medium text-foreground line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">{product.category}</p>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
