import { create } from 'zustand';
import {
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from '../services/productService';
import type { AdminProduct } from '../types/AdminProduct';

import meatImg from '../assets/category-hero/meat.jpg';
import vegImg from '../assets/category-hero/vegetables.jpg';
import fruitImg from '../assets/category-hero/fruits.jpg';
import milkImg from '../assets/category-hero/milk.jpg';
import dryImg from '../assets/category-hero/dryfood.jpg';
import spiceImg from '../assets/category-hero/spices.jpg';
import drinkImg from '../assets/category-hero/drink.jpg';
import snackImg from '../assets/category-hero/snack.jpg';

const PRODUCTS_CACHE_KEY = 'greenmart_products_swr_v2';

// Offline / Cold-start fallback catalog so the storefront never renders empty
const FALLBACK_PRODUCTS: AdminProduct[] = [
  {
    id: 'fallback-1',
    name: 'Ba rọi heo sạch chuẩn mát 400g',
    price: 78000,
    salePrice: 65000,
    isSale: true,
    category: 'Thịt heo',
    image: meatImg,
    stock: 45,
    status: 'active',
    unit: 'khay',
    brand: 'GreenFarm',
    isFeatured: true,
    averageRating: 4.9,
    totalRatings: 28,
  } as any,
  {
    id: 'fallback-2',
    name: 'Combo rau củ hữu cơ Đà Lạt tươi mỗi sáng',
    price: 49000,
    salePrice: 39000,
    isSale: true,
    category: 'Rau lá',
    image: vegImg,
    stock: 60,
    status: 'active',
    unit: 'combo',
    brand: 'VietGAP',
    isFeatured: true,
    averageRating: 5.0,
    totalRatings: 42,
  } as any,
  {
    id: 'fallback-3',
    name: 'Trái cây đầu mùa tuyển chọn 1kg',
    price: 85000,
    salePrice: 69000,
    isSale: true,
    category: 'Trái cây',
    image: fruitImg,
    stock: 35,
    status: 'active',
    unit: 'kg',
    brand: 'GreenMart Organic',
    isFeatured: true,
    averageRating: 4.8,
    totalRatings: 19,
  } as any,
  {
    id: 'fallback-4',
    name: 'Sữa tươi tiệt trùng nguyên chất 1L',
    price: 36000,
    isSale: false,
    category: 'Sữa tươi',
    image: milkImg,
    stock: 80,
    status: 'active',
    unit: 'hộp',
    brand: 'Organic Dairy',
    isFeatured: true,
    averageRating: 4.9,
    totalRatings: 31,
  } as any,
  {
    id: 'fallback-5',
    name: 'Gạo thơm ST25 đặc sản Sóc Trăng 5kg',
    price: 185000,
    salePrice: 165000,
    isSale: true,
    category: 'Gạo, nếp',
    image: dryImg,
    stock: 50,
    status: 'active',
    unit: 'túi',
    brand: 'ST25',
    isFeatured: false,
    averageRating: 5.0,
    totalRatings: 54,
  } as any,
  {
    id: 'fallback-6',
    name: 'Bộ gia vị thảo mộc tự nhiên nguyên bản',
    price: 45000,
    isSale: false,
    category: 'Gia vị nêm',
    image: spiceImg,
    stock: 40,
    status: 'active',
    unit: 'hũ',
    brand: 'NaturalSpice',
    isFeatured: false,
    averageRating: 4.7,
    totalRatings: 14,
  } as any,
  {
    id: 'fallback-7',
    name: 'Nước ép trái cây tươi lạnh nguyên chất',
    price: 32000,
    isSale: false,
    category: 'Nước trà',
    image: drinkImg,
    stock: 70,
    status: 'active',
    unit: 'chai',
    brand: 'FreshPress',
    isFeatured: false,
    averageRating: 4.8,
    totalRatings: 23,
  } as any,
  {
    id: 'fallback-8',
    name: 'Bánh hạt dinh dưỡng nướng mật ong',
    price: 54000,
    salePrice: 44000,
    isSale: true,
    category: 'Bánh quy',
    image: snackImg,
    stock: 30,
    status: 'active',
    unit: 'gói',
    brand: 'HealthyBite',
    isFeatured: true,
    averageRating: 4.9,
    totalRatings: 17,
  } as any,
];

function readCachedProducts(): AdminProduct[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.items) ? parsed.items : [];
  } catch {
    return [];
  }
}

function writeCachedProducts(items: AdminProduct[]): void {
  try {
    localStorage.setItem(
      PRODUCTS_CACHE_KEY,
      JSON.stringify({ updatedAt: Date.now(), items })
    );
  } catch {
    // Ignore storage quota errors
  }
}

interface ProductState {
  products: AdminProduct[];
  loading: boolean;
  isFallback: boolean;
  error?: string;
  fetchAll: () => Promise<void>;
  add: (product: Partial<AdminProduct>) => Promise<void>;
  update: (id: number | string, product: Partial<AdminProduct>) => Promise<void>;
  remove: (id: number | string) => Promise<void>;
}

const initialCachedProducts = typeof window !== 'undefined' ? readCachedProducts() : [];

export const useProductStore = create<ProductState>((set, get) => ({
  products: initialCachedProducts,
  loading: false,
  isFallback: false,
  error: undefined,

  fetchAll: async () => {
    const hasExisting = get().products.length > 0 && !get().isFallback;
    if (!hasExisting) {
      set({ loading: true, error: undefined });
    }
    try {
      const products = await fetchProducts();
      const mapped = products.map(p => ({ ...p, id: p.id ?? (p as any)._id }));
      writeCachedProducts(mapped);
      set({ products: mapped, loading: false, isFallback: false, error: undefined });
    } catch (err: any) {
      const current = get().products;
      set({
        products: current.length > 0 ? current : FALLBACK_PRODUCTS,
        isFallback: current.length === 0,
        error: err?.message || 'Lỗi lấy sản phẩm',
        loading: false,
      });
    }
  },

  add: async product => {
    set({ loading: true, error: undefined });
    try {
      const newProduct = await addProduct(product);
      const next = [newProduct, ...get().products.filter(p => !String(p.id).startsWith('fallback-'))];
      writeCachedProducts(next);
      set({ products: next, loading: false, isFallback: false });
    } catch (err: any) {
      set({ error: err.message || 'Lỗi thêm sản phẩm', loading: false });
    }
  },

  update: async (id, product) => {
    set({ loading: true, error: undefined });
    try {
      const updated = await updateProduct(id, product);
      const next = get().products.map(p => (p.id === updated.id ? updated : p));
      writeCachedProducts(next);
      set({ products: next, loading: false });
    } catch (err: any) {
      set({ error: err.message || 'Lỗi cập nhật sản phẩm', loading: false });
    }
  },

  remove: async id => {
    set({ loading: true, error: undefined });
    try {
      await deleteProduct(id);
      const next = get().products.filter(p => p.id !== id);
      writeCachedProducts(next);
      set({ products: next, loading: false });
    } catch (err: any) {
      set({ error: err.message || 'Lỗi xóa sản phẩm', loading: false });
    }
  },
}));
