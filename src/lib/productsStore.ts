import { useEffect, useState } from "react";
import { products as staticProducts, type Product } from "@/data/products";

const STORAGE_KEY = "custom_products";
const EVENT = "custom-products-changed";

const readCustom = (): Product[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Product[]) : [];
  } catch {
    return [];
  }
};

const writeCustom = (list: Product[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  window.dispatchEvent(new Event(EVENT));
};

export const getCustomProducts = (): Product[] => readCustom();

export const getAllProductsSync = (): Product[] => {
  // custom products first so newly added items surface at the top
  return [...readCustom(), ...staticProducts];
};

export const addCustomProduct = (p: Omit<Product, "id" | "custom">): Product => {
  const product: Product = {
    ...p,
    id: `custom-${Date.now().toString(36)}`,
    custom: true,
  };
  const next = [product, ...readCustom()];
  writeCustom(next);
  return product;
};

export const deleteCustomProduct = (id: string) => {
  writeCustom(readCustom().filter((p) => p.id !== id));
};

export const getProductByIdAny = (id: string): Product | undefined =>
  getAllProductsSync().find((p) => p.id === id);

export const useAllProducts = (): Product[] => {
  const [list, setList] = useState<Product[]>(() => getAllProductsSync());
  useEffect(() => {
    const refresh = () => setList(getAllProductsSync());
    window.addEventListener(EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return list;
};
