import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCartStore } from "@/stores/cartStore";
import { getImage } from "@/lib/images";

const Cart = () => {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCartStore();
  const total = totalPrice();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <div className="container mx-auto px-6 py-16">
          <motion.h1
            className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Cart
          </motion.h1>

          {items.length === 0 ? (
            <div className="text-center py-24">
              <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-6" />
              <p className="text-lg text-muted-foreground mb-6">Your cart is empty</p>
              <Link
                to="/products"
                className="inline-block bg-foreground text-background py-3 px-8 rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Items */}
              <div className="lg:col-span-2 space-y-6">
                {items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    className="flex gap-6 p-4 rounded-2xl border border-border"
                  >
                    <img
                      src={getImage(item.product.image)}
                      alt={item.product.name}
                      className="w-24 h-24 rounded-lg object-cover bg-secondary"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          <p className="font-bold text-foreground">{item.product.name}</p>
                          <p className="text-sm text-muted-foreground">{item.product.category}</p>
                        </div>
                        <p className="font-bold">${item.product.price * item.quantity}</p>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-border rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-secondary transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Summary */}
              <div className="bg-secondary rounded-2xl p-8 h-fit">
                <h2 className="text-lg font-bold mb-6">Order Summary</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-bold">${total}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-bold">Free</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between">
                    <span className="font-bold">Total</span>
                    <span className="font-bold text-lg">${total}</span>
                  </div>
                </div>
                <Link
                  to="/checkout"
                  className="block w-full text-center bg-foreground text-background py-3 rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  Checkout
                </Link>
                <button
                  onClick={clearCart}
                  className="w-full mt-3 py-3 rounded-lg font-bold uppercase tracking-wider text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;
