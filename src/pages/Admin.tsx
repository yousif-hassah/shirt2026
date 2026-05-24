import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, LogOut, Package, Trash2, ArrowLeft, Upload, Plus, X, ImageIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  addCustomProduct,
  deleteCustomProduct,
  getCustomProducts,
} from "@/lib/productsStore";
import type { Product } from "@/data/products";
import { getImage } from "@/lib/images";

// Simple local password (client-side only — not real security).
// You can change this to any value you like.
const ADMIN_PASSWORD = "admin123";
const AUTH_KEY = "admin_auth";

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  createdAt: string;
  customer: {
    fullName: string;
    phone: string;
    city: string;
    address: string;
    notes?: string;
  };
  items: OrderItem[];
  total: number;
  paymentMethod: string;
  status?: string;
}

const Admin = () => {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (sessionStorage.getItem(AUTH_KEY) === "1") setAuthed(true);
  }, []);

  useEffect(() => {
    if (!authed) return;
    loadOrders();
  }, [authed]);

  const loadOrders = () => {
    try {
      const raw = localStorage.getItem("orders");
      const list: Order[] = raw ? JSON.parse(raw) : [];
      // newest first
      list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
      setOrders(list);
    } catch {
      setOrders([]);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(AUTH_KEY, "1");
      setAuthed(true);
      toast.success("تم تسجيل الدخول");
    } else {
      toast.error("كلمة السر غير صحيحة");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setAuthed(false);
    setPassword("");
  };

  const deleteOrder = (orderId: string) => {
    const next = orders.filter((o) => o.id !== orderId);
    setOrders(next);
    localStorage.setItem("orders", JSON.stringify(next));
    toast.success("تم حذف الطلب");
  };

  const clearAll = () => {
    if (!confirm("هل أنت متأكد من حذف جميع الطلبات؟")) return;
    localStorage.setItem("orders", JSON.stringify([]));
    setOrders([]);
    toast.success("تم مسح كل الطلبات");
  };

  const updateStatus = (orderId: string, status: string) => {
    const next = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    setOrders(next);
    localStorage.setItem("orders", JSON.stringify(next));
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 pt-24 pb-16">
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleLogin}
            className="w-full max-w-sm bg-card border border-border rounded-3xl p-8 shadow-sm"
          >
            <div className="flex flex-col items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-black tracking-tight uppercase">Admin Access</h1>
              <p className="text-sm text-muted-foreground text-center">
                أدخل كلمة السر للدخول إلى لوحة التحكم
              </p>
            </div>
            <Input
              type="password"
              autoFocus
              placeholder="كلمة السر"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 rounded-xl"
            />
            <Button type="submit" className="w-full mt-4 h-11 rounded-xl font-bold uppercase tracking-widest">
              دخول
            </Button>
            <p className="text-[11px] text-muted-foreground text-center mt-4">
              كلمة السر الافتراضية: <span className="font-mono">admin123</span>
            </p>
          </motion.form>
        </main>
        <Footer />
      </div>
    );
  }

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const totalItems = orders.reduce(
    (s, o) => s + o.items.reduce((x, i) => x + i.quantity, 0),
    0
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground mb-2"
            >
              <ArrowLeft className="w-3 h-3" /> Back
            </Link>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight uppercase">
              Admin Dashboard
            </h1>
          </div>
          <div className="flex gap-2">
            {orders.length > 0 && (
              <Button
                variant="outline"
                onClick={clearAll}
                className="rounded-xl uppercase tracking-widest text-xs"
              >
                <Trash2 className="w-4 h-4" /> مسح الكل
              </Button>
            )}
            <Button
              variant="outline"
              onClick={handleLogout}
              className="rounded-xl uppercase tracking-widest text-xs"
            >
              <LogOut className="w-4 h-4" /> خروج
            </Button>
          </div>
        </div>

        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="mb-8">
            <TabsTrigger value="orders" className="uppercase tracking-widest text-xs">
              Orders
            </TabsTrigger>
            <TabsTrigger value="products" className="uppercase tracking-widest text-xs">
              Products
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {[
                { label: "Orders", value: orders.length },
                { label: "Items Sold", value: totalItems },
                { label: "Revenue", value: `$${totalRevenue.toFixed(2)}` },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-card border border-border rounded-2xl p-5"
                >
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </p>
                  <p className="text-2xl font-black mt-2">{s.value}</p>
                </div>
              ))}
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-border rounded-3xl">
                <Package className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">لا توجد طلبات بعد.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((o) => (
                  <motion.div
                    key={o.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card border border-border rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <p className="text-xs uppercase tracking-widest text-muted-foreground">
                          {new Date(o.createdAt).toLocaleString()}
                        </p>
                        <p className="font-mono text-sm font-bold mt-1">{o.id}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={o.status || "pending"}
                          onChange={(e) => updateStatus(o.id, e.target.value)}
                          className="h-9 rounded-lg border border-input bg-background px-2 text-xs uppercase tracking-widest"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        <Button
                          size="icon"
                          variant="outline"
                          className="rounded-lg h-9 w-9"
                          onClick={() => deleteOrder(o.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-1">
                        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                          Customer
                        </p>
                        <p className="font-semibold">{o.customer.fullName}</p>
                        <p className="text-muted-foreground">📞 {o.customer.phone}</p>
                        <p className="text-muted-foreground">
                          📍 {o.customer.city} — {o.customer.address}
                        </p>
                        {o.customer.notes && (
                          <p className="text-muted-foreground italic">"{o.customer.notes}"</p>
                        )}
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                          Items
                        </p>
                        <ul className="space-y-1">
                          {o.items.map((it) => (
                            <li
                              key={it.id}
                              className="flex justify-between gap-2 text-sm"
                            >
                              <span>
                                {it.name}{" "}
                                <span className="text-muted-foreground">×{it.quantity}</span>
                              </span>
                              <span className="font-semibold">
                                ${(it.price * it.quantity).toFixed(2)}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex justify-between mt-3 pt-3 border-t border-border font-bold">
                          <span className="uppercase tracking-widest text-xs">Total</span>
                          <span>${o.total.toFixed(2)}</span>
                        </div>
                        <p className="text-[11px] uppercase tracking-widest text-muted-foreground mt-2">
                          Payment: {o.paymentMethod}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="products">
            <ProductsPanel />
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
};

export default Admin;

// ----------------- Products Panel -----------------

const CATEGORIES: { label: string; slug: string }[] = [
  { label: "Apparel", slug: "apparel" },
  { label: "Accessories", slug: "accessories" },
  { label: "Footwear", slug: "footwear" },
  { label: "Other", slug: "other" },
];

const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

interface FormState {
  name: string;
  price: string;
  categorySlug: string;
  stock: string;
  description: string;
  tag: string;
  sizes: string;
  colors: string;
  image: string;
}

const emptyForm: FormState = {
  name: "",
  price: "",
  categorySlug: "apparel",
  stock: "1",
  description: "",
  tag: "NEW",
  sizes: "",
  colors: "",
  image: "",
};

const ProductsPanel = () => {
  const [list, setList] = useState<Product[]>(() => getCustomProducts());
  const [form, setForm] = useState<FormState>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const refresh = () => setList(getCustomProducts());

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("الملف يجب أن يكون صورة");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error("حجم الصورة يجب ألا يتجاوز 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => set("image", reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(form.price);
    const stock = parseInt(form.stock || "0", 10);
    if (!form.name.trim()) return toast.error("اسم المنتج مطلوب");
    if (!Number.isFinite(price) || price <= 0) return toast.error("السعر غير صحيح");
    if (!Number.isFinite(stock) || stock < 0) return toast.error("الكمية غير صحيحة");
    if (!form.image) return toast.error("الرجاء رفع صورة للمنتج");

    setSubmitting(true);
    const cat = CATEGORIES.find((c) => c.slug === form.categorySlug)!;
    try {
      addCustomProduct({
        name: form.name.trim(),
        price,
        category: cat.label,
        categorySlug: cat.slug,
        image: form.image,
        description: form.description.trim() || "Premium quality product.",
        stock,
        tag: form.tag.trim().toUpperCase() || "NEW",
        sizes: form.sizes
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        colors: form.colors
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      toast.success("تم إضافة المنتج");
      setForm(emptyForm);
      if (fileRef.current) fileRef.current.value = "";
      refresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = (id: string) => {
    if (!confirm("حذف هذا المنتج؟")) return;
    deleteCustomProduct(id);
    refresh();
    toast.success("تم الحذف");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 bg-card border border-border rounded-2xl p-5 sm:p-6 space-y-4 h-fit lg:sticky lg:top-24"
      >
        <h2 className="text-lg font-black uppercase tracking-tight flex items-center gap-2">
          <Plus className="w-5 h-5" /> Add Product
        </h2>

        {/* Image upload */}
        <div>
          <label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
            Product Image
          </label>
          <div className="relative border-2 border-dashed border-border rounded-2xl aspect-square overflow-hidden bg-secondary/40 flex items-center justify-center">
            {form.image ? (
              <>
                <img src={form.image} alt="preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    set("image", "");
                    if (fileRef.current) fileRef.current.value = "";
                  }}
                  className="absolute top-2 right-2 bg-background/90 hover:bg-background rounded-full p-1.5 border border-border"
                  aria-label="Remove image"
                >
                  <X className="w-4 h-4" />
                </button>
              </>
            ) : (
              <label className="flex flex-col items-center justify-center text-muted-foreground cursor-pointer w-full h-full text-sm">
                <ImageIcon className="w-8 h-8 mb-2" />
                <span className="font-semibold">Click to upload</span>
                <span className="text-xs">PNG, JPG up to 2MB</span>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={onFile}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-1 block">
              Name
            </label>
            <Input
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              maxLength={80}
              className="rounded-xl"
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-1 block">
              Price ($)
            </label>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={(e) => set("price", e.target.value)}
              className="rounded-xl"
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-1 block">
              Stock
            </label>
            <Input
              type="number"
              min="0"
              step="1"
              value={form.stock}
              onChange={(e) => set("stock", e.target.value)}
              className="rounded-xl"
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-1 block">
              Category
            </label>
            <select
              value={form.categorySlug}
              onChange={(e) => set("categorySlug", e.target.value)}
              className="w-full h-10 rounded-xl border border-input bg-background px-3 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-1 block">
              Tag
            </label>
            <Input
              value={form.tag}
              onChange={(e) => set("tag", e.target.value)}
              maxLength={20}
              placeholder="NEW, SALE..."
              className="rounded-xl"
            />
          </div>

          <div className="col-span-2">
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-1 block">
              Sizes <span className="normal-case text-[10px]">(comma separated)</span>
            </label>
            <Input
              value={form.sizes}
              onChange={(e) => set("sizes", e.target.value)}
              placeholder="S, M, L, XL"
              className="rounded-xl"
            />
          </div>

          <div className="col-span-2">
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-1 block">
              Colors <span className="normal-case text-[10px]">(comma separated)</span>
            </label>
            <Input
              value={form.colors}
              onChange={(e) => set("colors", e.target.value)}
              placeholder="Black, White, Blue"
              className="rounded-xl"
            />
          </div>

          <div className="col-span-2">
            <label className="text-xs uppercase tracking-widest text-muted-foreground mb-1 block">
              Description
            </label>
            <Textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              maxLength={400}
              rows={3}
              className="rounded-xl"
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="w-full h-11 rounded-xl uppercase tracking-widest font-bold"
        >
          <Upload className="w-4 h-4" /> Add Product
        </Button>
      </form>

      {/* List */}
      <div className="lg:col-span-3">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
            Custom Products ({list.length})
          </h2>
        </div>

        {list.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-border rounded-3xl">
            <Package className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground text-sm">لم تتم إضافة منتجات بعد.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {list.map((p) => (
              <div
                key={p.id}
                className="bg-card border border-border rounded-2xl overflow-hidden"
              >
                <div className="aspect-square bg-secondary overflow-hidden">
                  <img
                    src={getImage(p.image)}
                    alt={p.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="font-bold text-sm line-clamp-1">{p.name}</p>
                    <Button
                      size="icon"
                      variant="outline"
                      className="rounded-lg h-8 w-8 shrink-0"
                      onClick={() => handleDelete(p.id)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {p.category} · Stock: {p.stock}
                  </p>
                  <p className="font-black">${p.price.toFixed(2)}</p>
                  {(p.sizes?.length || p.colors?.length) ? (
                    <p className="text-[11px] text-muted-foreground mt-2 line-clamp-2">
                      {p.sizes?.length ? `Sizes: ${p.sizes.join(", ")}` : ""}
                      {p.sizes?.length && p.colors?.length ? " · " : ""}
                      {p.colors?.length ? `Colors: ${p.colors.join(", ")}` : ""}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

