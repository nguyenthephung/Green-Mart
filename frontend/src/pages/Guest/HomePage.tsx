import React, { useEffect, useState, useMemo, useCallback, memo } from 'react';
import { useLocation } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';

import { useProductStore } from '../../stores/useProductStore';
import { useCategoryStore } from '../../stores/useCategoryStore';
import { useFlashSaleStore } from '../../stores/useFlashSaleStore';
import { useCartStore } from '../../stores/useCartStore';
import { useSEO } from '../../hooks/useSEO';

import HeroSection from '../../components/Guest/home/sections/HeroSection';
import EditorialLandingSections from '../../components/Guest/home/sections/EditorialLandingSections';
import FreshnessAndFaqSections from '../../components/Guest/home/sections/FreshnessAndFaqSections';
import SaleSection from '../../components/Guest/home/sections/SaleSection';
import FeaturedProductsSection from '../../components/Guest/home/sections/FeaturedProductsSection';
import CategoriesSection from '../../components/Guest/home/sections/CategoriesSection';
import FlashSaleSection from '../../components/Guest/FlashSale/FlashSaleSection';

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
    <div className="min-h-screen bg-[#FDF9EE] dark:bg-[#171913]">
      {/* Band 1 & 2: Full-bleed Hero + Golden Mustard Marquee Ticker */}
      <HeroSection />

      {/* Band 3, 4, 5, 6: Value Grid + Pastel Mosaic + Olive Wave + Sticker Shelf */}
      <EditorialLandingSections />

      {/* Live Storefront Shelves (Flash Deal, Sale, Featured, Category Shelves) */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <FlashSaleSection />
      </div>

      {loading && (!products || products.length === 0) && !hasTimedOut && (
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card-3d p-3.5 space-y-3 animate-pulse">
                <div className="aspect-square rounded-2xl bg-[#EFE5C8]/60 dark:bg-white/8" />
                <div className="h-4 bg-[#EFE5C8]/60 dark:bg-white/8 rounded w-3/4" />
                <div className="h-4 bg-[#EFE5C8]/60 dark:bg-white/8 rounded w-1/2" />
              </div>
            ))}
          </div>
        </div>
      )}

      {hasTimedOut && (!products || products.length === 0) && (
        <div className="max-w-xl mx-auto px-4 py-8">
          <div className="card-3d p-7 text-center space-y-3">
            <h2 className="font-display text-xl font-extrabold">Đang kết nối dữ liệu kệ hàng...</h2>
            <p className="text-sm text-[#5A5B50] dark:text-stone-400">
              Máy chủ API đang khởi động lại sau thời gian nghỉ. Bạn vui lòng bấm tải lại nhé.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="btn-mustard px-5 py-2.5 rounded-xl text-sm mx-auto"
            >
              <RefreshCw size={15} />
              <span>Tải lại kệ hàng</span>
            </button>
          </div>
        </div>
      )}

      <SaleSection saleProducts={saleProducts} handleAddToCart={handleAddToCart} />

      <FeaturedProductsSection
        featuredProducts={featuredProducts}
        handleAddToCart={handleAddToCart}
      />

      <CategoriesSection
        getProductsByCategory={getProductsByCategory}
        handleAddToCart={handleAddToCart}
        products={products}
        sections={categorySections}
      />

      {/* Band 7 & 8: Freshness Spotlight 3-Card Grid + Clean Editorial FAQ */}
      <FreshnessAndFaqSections />
    </div>
  );
});

Home.displayName = 'Home';

export default Home;
