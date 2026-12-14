import { create } from 'zustand';
import type { Category } from '../types/Category';
import {
  getCategories,
  addCategory,
  editCategory as editCategoryApi,
  deleteCategory,
  toggleCategoryStatus,
} from '../services/categoryService';

const CATEGORIES_CACHE_KEY = 'greenmart_categories_swr_v2';

const FALLBACK_CATEGORIES: Category[] = [
  {
    id: 'cat-fallback-1',
    name: 'Thịt, cá, trứng, hải sản',
    subs: ['Thịt heo', 'Thịt bò', 'Thịt gà, vịt, chim', 'Cá, hải sản, khô', 'Trứng gà, vịt, cút'],
    icon: '🥩',
    description: 'Thịt sạch và hải sản bảo quản chuẩn lạnh 0–4°C mỗi ngày.',
    productCount: 8,
    status: 'active',
  } as any,
  {
    id: 'cat-fallback-2',
    name: 'Rau, củ, nấm, trái cây',
    subs: ['Trái cây', 'Rau lá', 'Củ, quả', 'Nấm các loại'],
    icon: '🥬',
    description: 'Rau củ hữu cơ Đà Lạt và trái cây tươi theo mùa.',
    productCount: 8,
    status: 'active',
  } as any,
  {
    id: 'cat-fallback-3',
    name: 'Sữa các loại',
    subs: ['Sữa tươi', 'Sữa chua', 'Phô mai, bơ'],
    icon: '🥛',
    description: 'Sữa tươi tiệt trùng và chế phẩm bơ sữa giàu dinh dưỡng.',
    productCount: 5,
    status: 'active',
  } as any,
  {
    id: 'cat-fallback-4',
    name: 'Gạo, bột, đồ khô',
    subs: ['Gạo, nếp', 'Gia vị nêm', 'Bánh quy', 'Nước trà'],
    icon: '🌾',
    description: 'Gạo ST25, gia vị tự nhiên và thực phẩm khô thiết yếu.',
    productCount: 6,
    status: 'active',
  } as any,
];

function readCachedCategories(): Category[] {
  try {
    const raw = localStorage.getItem(CATEGORIES_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.items) ? parsed.items : [];
  } catch {
    return [];
  }
}

function writeCachedCategories(items: Category[]): void {
  try {
    localStorage.setItem(
      CATEGORIES_CACHE_KEY,
      JSON.stringify({ updatedAt: Date.now(), items })
    );
  } catch {
    // Ignore quota errors
  }
}

interface CategoryStore {
  categories: Category[];
  loading: boolean;
  isFallback: boolean;
  error: string | null;
  fetchCategories: () => Promise<void>;
  add: (cat: Omit<Category, 'id'>) => Promise<void>;
  edit: (cat: Category) => Promise<void>;
  remove: (id: string) => Promise<void>;
  toggleStatus: (id: string) => Promise<void>;
}

const initialCachedCategories = typeof window !== 'undefined' ? readCachedCategories() : [];

export const useCategoryStore = create<CategoryStore>((set, get) => ({
  categories: initialCachedCategories,
  loading: false,
  isFallback: false,
  error: null,

  async fetchCategories() {
    const hasExisting = get().categories.length > 0 && !get().isFallback;
    if (!hasExisting) {
      set({ loading: true, error: null });
    }
    try {
      const data = await getCategories();
      const mapped = Array.isArray(data)
        ? data.map((cat: any) => ({
            ...cat,
            id: cat._id ? String(cat._id) : cat.id,
          }))
        : [];

      const uniqueCategories = mapped.filter(
        (cat, index, self) => index === self.findIndex(c => c.id === cat.id)
      );

      writeCachedCategories(uniqueCategories);
      set({ categories: uniqueCategories, loading: false, isFallback: false, error: null });
    } catch (err: any) {
      const current = get().categories;
      set({
        categories: current.length > 0 ? current : FALLBACK_CATEGORIES,
        isFallback: current.length === 0,
        error: err?.message || 'Lỗi tải danh mục',
        loading: false,
      });
    }
  },

  async add(cat) {
    set({ loading: true, error: null });
    try {
      const addedRaw = await addCategory(cat);
      const added = {
        ...addedRaw,
        id: (addedRaw as any)._id ? String((addedRaw as any)._id) : addedRaw.id,
      };
      set(state => {
        const base = state.categories.filter(c => !String(c.id).startsWith('cat-fallback-'));
        const existingIndex = base.findIndex(c => c.id === added.id);
        const next =
          existingIndex >= 0
            ? base.map((c, idx) => (idx === existingIndex ? added : c))
            : [...base, added];
        writeCachedCategories(next);
        return { categories: next, loading: false, isFallback: false };
      });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  async edit(cat) {
    set({ loading: true, error: null });
    try {
      const updatedRaw = await editCategoryApi(cat);
      const updated = {
        ...updatedRaw,
        id: (updatedRaw as any)._id ? String((updatedRaw as any)._id) : updatedRaw.id,
      };
      const next = get().categories.map(c => (c.id === updated.id ? updated : c));
      writeCachedCategories(next);
      set({ categories: next, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  async remove(id: string) {
    set({ loading: true, error: null });
    try {
      await deleteCategory(id);
      const next = get().categories.filter(c => String(c.id) !== String(id));
      writeCachedCategories(next);
      set({ categories: next, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  async toggleStatus(id: string) {
    set({ loading: true, error: null });
    try {
      const updatedRaw = await toggleCategoryStatus(id);
      const updated = {
        ...updatedRaw,
        id: (updatedRaw as any)._id ? String((updatedRaw as any)._id) : updatedRaw.id,
      };
      const next = get().categories.map(c => (c.id === updated.id ? updated : c));
      writeCachedCategories(next);
      set({ categories: next, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));
