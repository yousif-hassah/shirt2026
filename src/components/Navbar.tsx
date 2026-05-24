import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const totalItems = useCartStore((s) => s.totalItems());
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { to: "/products", label: "Shop All" },
    { to: "/products?category=apparel", label: "Apparel" },
    { to: "/products?category=accessories", label: "Accessories" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-background/60 backdrop-blur-sm border-b border-transparent"
      )}
    >
      <div className="container mx-auto flex items-center justify-between h-14 md:h-16 px-4 sm:px-6">
        {/* Left: desktop links / mobile menu button */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-secondary transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "text-xs lg:text-sm font-semibold tracking-widest uppercase transition-colors",
                    isActive ? "text-primary" : "text-foreground hover:text-primary"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Center logo */}
        <Link
          to="/"
          className="text-lg md:text-xl font-black tracking-tight uppercase text-foreground"
        >
          ✦ SHOP
        </Link>

        {/* Right: cart */}
        <Link
          to="/cart"
          className="relative inline-flex items-center gap-2 text-xs lg:text-sm font-semibold tracking-widest uppercase text-foreground hover:text-primary transition-colors"
          aria-label={`Cart, ${totalItems} items`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="hidden sm:inline">Cart</span>
          <span
            className={cn(
              "min-w-5 h-5 px-1.5 inline-flex items-center justify-center text-[10px] font-bold rounded-full transition-colors",
              totalItems > 0
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            )}
          >
            {totalItems}
          </span>
        </Link>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out border-b border-border bg-background",
          open ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-4 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  "px-3 py-3 rounded-lg text-sm font-semibold tracking-widest uppercase transition-colors",
                  isActive
                    ? "bg-secondary text-primary"
                    : "text-foreground hover:bg-secondary"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
