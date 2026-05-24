import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import PromoBanner from "@/components/PromoBanner";
import Footer from "@/components/Footer";
import { useAllProducts } from "@/lib/productsStore";

const Index = () => {
  const all = useAllProducts();
  const apparel = all.filter((p) => p.categorySlug === "apparel");
  const accessories = all.filter((p) => p.categorySlug === "accessories");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <ProductGrid title="Apparel" products={apparel} viewAllLink="/products?category=apparel" />
        <PromoBanner />
        <ProductGrid title="Accessories" products={accessories} viewAllLink="/products?category=accessories" />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
