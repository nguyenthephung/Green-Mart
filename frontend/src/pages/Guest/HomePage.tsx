import React, { useEffect, useState, useMemo, useCallback, memo } from 'react';
import { useLocation } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';

import { useProductStore } from '../../stores/useProductStore';
import { useCategoryStore } from '../../stores/useCategoryStore';
import { useFlashSaleStore } from '../../stores/useFlashSaleStore';
import { useCartStore } from '../../stores/useCartStore';
import { useSEO } from '../../hooks/useSEO';

import HeroSection from '../../components/Guest/home/sections/HeroSection';
import SaleBanner from '../../components/Guest/home/sections/SaleBanner';
import SaleSection from '../../components/Guest/home/sections/SaleSection';
import FeaturedProductsSection from '../../components/Guest/home/sections/FeaturedProductsSection';
import CategoryBanner from '../../components/Guest/home/sections/CategoryBanner';
import CategoriesSection from '../../components/Guest/home/sections/CategoriesSection';
import TestimonialsSection from '../../components/Guest/home/sections/TestimonialsSection';
import FlashSaleSection from '../../components/Guest/FlashSale/FlashSaleSection';
import { testimonials } from '../../data/Guest/Home';

const Home: React.FC = memo(() => {
  useSEO({ page: 'home' });

  const location = useLocation();
  const fetchAllProducts = useProductStore(state => state.fetchAll);
  const products = useProductStore((state: any) => state.products);
  const loading = useProductStore(state => state.loading);

  const fetchCategories = useCategoryStore(state => state.fetchCategories);
  const categories = useCategoryStore(state => state.categories);

  const { fetchActiveFlashSales, getFlashSaleForProduct } = useFlashSaleStore();
  const addToCart = useCartStore(state => state.addToCart);

  const [hasTimedOut, setHasTimedOut] = useState(false);

  useEffect(() => {
    fetchAllProducts();
    fetchCategories();
    fetchActiveFlashSales();
  }, [location.pathname, fetchAllProducts, fetchCategories, fetchActiveFlashSales]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (!products || products.length === 0) {
        setHasTimedOut(true);
      }
    }, 8000);
    return () => clearTimeout(timeoutId);
  }, [products]);

  const handleAddToCart = useCallback(
    (product: any) => {
      const id = String(product._id || product.id);
      const type = product.type || (product.units && product.units[0]?.type) || 'count';
      const flashSaleInfo = getFlashSaleForProduct(id);

      let price: number;
      if (flashSaleInfo) {
        price = flashSaleInfo.product.flashSalePrice;
      } else {
        price =
          typeof product.salePrice === 'number'
            ? product.salePrice
            : typeof product.price === 'number'
              ? product.price
              : (product.units && product.units[0]?.price) || 0;
      }

      const unit = product.unit || (product.units && product.units[0]?.type) || '';

      addToCart({
        id,
        name: product.name,
        price,
        image: product.image,
        unit,
        quantity: type === 'weight' ? 0 : 1,
        type,
        weight: type === 'weight' ? 1 : undefined,
        flashSale: flashSaleInfo
          ? {
              flashSaleId: flashSaleInfo.flashSale._id,
              isFlashSale: true,
              originalPrice: flashSaleInfo.product.originalPrice,
              discountPercentage: flashSaleInfo.product.discountPercentage,
            }
          : undefined,
      });
    },
    [addToCart, getFlashSaleForProduct]
  );

  const normalizeProduct = useCallback(
    (product: any) => ({
      ...product,
      id: product.id ?? product._id,
      price:
        typeof product.price === 'number'
          ? product.price
          : product.units && product.units.length > 0 && typeof product.units[0].price === 'number'
            ? product.units[0].price
            : 0,
      unit:
        product.unit ||
        (product.units && product.units.length > 0 ? product.units[0].type : undefined),
    }),
    []
  );

  const saleProducts = useMemo(
    () =>
      products
        .filter(
          (p: any) =>
            p.status === 'active' &&
            p.isSale &&
            (typeof p.price === 'number' ||
              (p.units && p.units.length > 0 && typeof p.units[0].price === 'number'))
        )
        .map(normalizeProduct),
    [products, normalizeProduct]
  );

  const featuredProducts = useMemo(
    () =>
      products
        .filter(
          (p: any) =>
            p.isFeatured &&
            p.status === 'active' &&
            (typeof p.price === 'number' ||
              (p.units && p.units.length > 0 && typeof p.units[0].price === 'number'))
        )
        .map(normalizeProduct),
    [products, normalizeProduct]
  );

  const categorySections = useMemo(
    () =>
      categories
        .filter(cat => cat.status === 'active' && cat.subs && cat.subs.length > 0)
        .map(cat => {
          const totalProducts = products.filter((product: any) => {
            if (product.status !== 'active') return false;
            const hasValidPrice =
              typeof product.price === 'number' ||
              (product.units &&
                product.units.length > 0 &&
                typeof product.units[0].price === 'number');
            return hasValidPrice && cat.subs.includes(product.category);
          }).length;

          return {
            title: cat.name,
            category: cat.name,
            id: cat.id || cat.name,
            viewMoreLink: `/category/${encodeURIComponent(cat.name)}`,
            productCount: totalProducts,
          };
        }),
    [categories, products]
  );

  const getProductsByCategory = useMemo(() => {
    return (parentCategoryName: string) => {
      const parentCategory = categories.find(cat => cat.name === parentCategoryName);
      if (!parentCategory || !parentCategory.subs) return [];

      return products
        .filter((product: any) => {
          if (product.status !== 'active') return false;
          const hasValidPrice =
            typeof product.price === 'number' ||
            (product.units &&
              product.units.length > 0 &&
              typeof product.units[0].price === 'number');
          return hasValidPrice && parentCategory.subs.includes(product.category);
        })
        .map(normalizeProduct)
        .slice(0, 8);
    };
  }, [products, categories, normalizeProduct]);

  return (
    <div className="min-h-screen bg-[#F7F6F2] dark:bg-[#0E1311]">
      {/* 3D Interactive Bento Hero & Value Pillars */}
      <HeroSection />

      {/* Flash Sale Module (Renders when active flash sale exists) */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <FlashSaleSection />
      </div>

      {/* Loading Skeleton Grid while fetching initial catalog */}
      {loading && (!products || products.length === 0) && !hasTimedOut && (
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card-3d p-3.5 space-y-3 animate-pulse">
                <div className="aspect-square rounded-2xl bg-stone-200/70 dark:bg-white/8" />
                <div className="h-4 bg-stone-200/70 dark:bg-white/8 rounded w-3/4" />
                <div className="h-4 bg-stone-200/70 dark:bg-white/8 rounded w-1/2" />
                <div className="flex justify-between items-center pt-2">
                  <div className="h-5 bg-stone-200/70 dark:bg-white/8 rounded w-20" />
                  <div className="h-9 bg-stone-200/70 dark:bg-white/8 rounded-xl w-20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Offline / Timeout Retry State */}
      {hasTimedOut && (!products || products.length === 0) && (
        <div className="max-w-xl mx-auto px-4 py-10">
          <div className="card-3d p-7 text-center space-y-3">
            <h2 className="font-display text-xl font-extrabold text-stone-900 dark:text-white">
              Đang đánh thức máy chủ dữ liệu...
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Máy chủ API có thể mất vài giây khởi động sau thời gian nghỉ. Hãy bấm tải lại để cập
              nhật kệ hàng mới nhất.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="btn-3d-green px-5 py-2.5 rounded-xl text-sm mx-auto"
            >
              <RefreshCw size={15} />
              <span>Tải lại kệ hàng</span>
            </button>
          </div>
        </div>
      )}

      {/* Dynamic Sale Banner (if active in DB) + Sale Section */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <SaleBanner />
      </div>
      <SaleSection saleProducts={saleProducts} handleAddToCart={handleAddToCart} />

      {/* Featured Products */}
      <FeaturedProductsSection
        featuredProducts={featuredProducts}
        handleAddToCart={handleAddToCart}
      />

      {/* Dynamic Category Banners (if active in DB) + 3D Category Shelves */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <CategoryBanner />
      </div>
      <CategoriesSection
        getProductsByCategory={getProductsByCategory}
        handleAddToCart={handleAddToCart}
        products={products}
        sections={categorySections}
      />

      {/* Verified Customer Reviews */}
      <TestimonialsSection testimonials={testimonials} />
    </div>
  );
});

Home.displayName = 'Home';

export default Home;
