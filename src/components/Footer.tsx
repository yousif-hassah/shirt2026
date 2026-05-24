import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-surface-dark text-surface-dark-foreground py-12 sm:py-16 px-4 sm:px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="text-xl font-black tracking-tight uppercase">
              ✦ SHOP
            </Link>
            <p className="text-xs text-muted-foreground mt-3 max-w-xs">
              Premium streetwear classics. Designed to last, built for everyday.
            </p>
          </div>

          <div>
            <p className="text-[10px] font-bold tracking-widest uppercase mb-3">Shop</p>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-xs text-muted-foreground hover:text-primary-foreground transition-colors">All Products</Link></li>
              <li><Link to="/products?category=apparel" className="text-xs text-muted-foreground hover:text-primary-foreground transition-colors">Apparel</Link></li>
              <li><Link to="/products?category=accessories" className="text-xs text-muted-foreground hover:text-primary-foreground transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-bold tracking-widest uppercase mb-3">Help</p>
            <ul className="space-y-2">
              <li><a href="#" className="text-xs text-muted-foreground hover:text-primary-foreground transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="text-xs text-muted-foreground hover:text-primary-foreground transition-colors">Contact</a></li>
              <li><a href="#" className="text-xs text-muted-foreground hover:text-primary-foreground transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-bold tracking-widest uppercase mb-3">Follow</p>
            <ul className="space-y-2">
              {["Twitter", "Instagram", "YouTube", "TikTok"].map((s) => (
                <li key={s}>
                  <a href="#" className="text-xs text-muted-foreground hover:text-primary-foreground transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] text-muted-foreground tracking-wider uppercase">
            © 2026 SHOP. All rights reserved.
          </p>
          <Link
            to="/admin"
            className="text-[10px] text-muted-foreground hover:text-primary-foreground tracking-wider uppercase transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
