import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { z } from "zod";
import { ShoppingBag, CheckCircle2, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCartStore } from "@/stores/cartStore";
import { getImage } from "@/lib/images";
import { toast } from "@/hooks/use-toast";

const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(20)
    .regex(/^[+0-9\s-]+$/, "Phone can only contain numbers"),
  city: z.string().trim().min(2, "City is required").max(60),
  address: z.string().trim().min(5, "Address is too short").max(200),
  notes: z.string().trim().max(400).optional(),
});

type FormState = z.infer<typeof checkoutSchema>;
type FormErrors = Partial<Record<keyof FormState, string>>;

const SHIPPING_FEE = 0;

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCartStore();
  const subtotal = totalPrice();
  const total = subtotal + SHIPPING_FEE;

  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    city: "",
    address: "",
    notes: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const handleChange = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = checkoutSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: FormErrors = {};
      parsed.error.issues.forEach((i) => {
        const key = i.path[0] as keyof FormState;
        if (!fieldErrors[key]) fieldErrors[key] = i.message;
      });
      setErrors(fieldErrors);
      toast({ title: "Please check the form", description: "Some fields are invalid." });
      return;
    }

    setSubmitting(true);
    const id = `ORD-${Date.now().toString(36).toUpperCase()}`;
    const order = {
      id,
      createdAt: new Date().toISOString(),
      customer: parsed.data,
      items: items.map((i) => ({
        id: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
      })),
      subtotal,
      shipping: SHIPPING_FEE,
      total,
      paymentMethod: "cash_on_delivery",
      status: "pending",
    };

    try {
      const prev = JSON.parse(localStorage.getItem("orders") || "[]");
      localStorage.setItem("orders", JSON.stringify([order, ...prev]));
    } catch {
      // ignore storage errors
    }

    await new Promise((r) => setTimeout(r, 700));
    setOrderId(id);
    clearCart();
    setSubmitting(false);
  };

  if (items.length === 0 && !orderId) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-16">
          <div className="container mx-auto px-6 py-24 text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-6" />
            <h1 className="text-3xl font-black uppercase tracking-tighter mb-4">
              Your cart is empty
            </h1>
            <p className="text-muted-foreground mb-6">
              Add some products before checking out.
            </p>
            <Link
              to="/products"
              className="inline-block bg-foreground text-background py-3 px-8 rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (orderId) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-16">
          <div className="container mx-auto px-6 py-24 max-w-xl text-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6"
            >
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
              Order Confirmed
            </h1>
            <p className="text-muted-foreground mb-2">
              Thanks for your order. We'll contact you shortly to confirm delivery.
            </p>
            <p className="font-mono text-sm text-foreground mb-8">
              Order ID: <span className="font-bold">{orderId}</span>
            </p>
            <div className="bg-secondary rounded-2xl p-6 text-left mb-8">
              <p className="text-sm text-muted-foreground mb-1">Payment Method</p>
              <p className="font-bold">Cash on Delivery</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate("/products")}
                className="bg-foreground text-background py-3 px-8 rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Continue Shopping
              </button>
              <button
                onClick={() => navigate("/")}
                className="border border-border py-3 px-8 rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-secondary transition-colors"
              >
                Back Home
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const inputCls =
    "w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <div className="container mx-auto px-6 py-12 md:py-16">
          <motion.h1
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Checkout
          </motion.h1>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12"
          >
            {/* Form */}
            <div className="lg:col-span-2 space-y-8">
              <section className="bg-card rounded-2xl border border-border p-6 md:p-8">
                <h2 className="text-lg font-bold uppercase tracking-wider mb-6">
                  Delivery Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={handleChange("fullName")}
                      className={inputCls}
                      placeholder="John Doe"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-destructive mt-1">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={handleChange("phone")}
                      className={inputCls}
                      placeholder="+1 555 555 5555"
                    />
                    {errors.phone && (
                      <p className="text-xs text-destructive mt-1">{errors.phone}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={handleChange("city")}
                      className={inputCls}
                      placeholder="New York"
                    />
                    {errors.city && (
                      <p className="text-xs text-destructive mt-1">{errors.city}</p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={handleChange("address")}
                      className={inputCls}
                      placeholder="Street, building, apartment"
                    />
                    {errors.address && (
                      <p className="text-xs text-destructive mt-1">{errors.address}</p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                      Notes (optional)
                    </label>
                    <textarea
                      value={form.notes}
                      onChange={handleChange("notes")}
                      rows={3}
                      className={inputCls}
                      placeholder="Any delivery instructions..."
                    />
                    {errors.notes && (
                      <p className="text-xs text-destructive mt-1">{errors.notes}</p>
                    )}
                  </div>
                </div>
              </section>

              <section className="bg-card rounded-2xl border border-border p-6 md:p-8">
                <h2 className="text-lg font-bold uppercase tracking-wider mb-6">
                  Payment Method
                </h2>
                <label className="flex items-start gap-4 p-4 border-2 border-primary rounded-xl cursor-pointer bg-primary/5">
                  <input
                    type="radio"
                    name="payment"
                    checked
                    readOnly
                    className="mt-1 accent-primary"
                  />
                  <div>
                    <p className="font-bold">Cash on Delivery</p>
                    <p className="text-sm text-muted-foreground">
                      Pay with cash when your order arrives.
                    </p>
                  </div>
                </label>
              </section>
            </div>

            {/* Summary */}
            <aside className="lg:sticky lg:top-24 h-fit">
              <div className="bg-secondary rounded-2xl p-6 md:p-8">
                <h2 className="text-lg font-bold uppercase tracking-wider mb-6">
                  Your Order
                </h2>
                <div className="space-y-4 mb-6 max-h-72 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-3 items-center">
                      <img
                        src={getImage(item.product.image)}
                        alt={item.product.name}
                        className="w-14 h-14 rounded-lg object-cover bg-background"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Qty {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-bold">
                        ${item.product.price * item.quantity}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 border-t border-border pt-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-bold">${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-bold">
                      {SHIPPING_FEE === 0 ? "Free" : `$${SHIPPING_FEE}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-border">
                    <span className="font-bold">Total</span>
                    <span className="font-black text-lg">${total}</span>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-foreground text-background py-3 rounded-lg font-bold uppercase tracking-wider text-sm hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Placing order...
                    </>
                  ) : (
                    "Place Order"
                  )}
                </button>
                <p className="text-xs text-muted-foreground text-center mt-3">
                  You'll pay in cash upon delivery.
                </p>
              </div>
            </aside>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
