import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import type { Product } from "@/data/products";

interface ProductGridProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
}

const ProductGrid = ({ title, products, viewAllLink = "/products" }: ProductGridProps) => {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="container mx-auto">
        <div className="flex items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <p className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-muted-foreground mb-1">
              Collection
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-foreground">
              {title}
            </h2>
          </div>
          <Link
            to={viewAllLink}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-widest uppercase text-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            View All
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
