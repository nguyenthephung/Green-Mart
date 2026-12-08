import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';
import type { Product } from '../../../types/Product';

interface CategorySectionProps {
  title: string;
  category: string;
  products: Product[];
  onAddToCart: (product: Product, event?: React.MouseEvent) => void;
  viewMoreLink: string;
  productCount: number;
  titleClass?: string;
}

const CategorySection: React.FC<CategorySectionProps> = ({
  title,
  category,
  products,
  onAddToCart,
  viewMoreLink,
  productCount,
}) => {
  if (!products || products.length === 0) return null;

  return (
    <section className="space-y-5">
      {/* Clean Editorial Retail Shelf Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-3 border-b border-stone-200/80 dark:border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-7 rounded-full bg-emerald-600 shadow-[0_2px_6px_rgba(22,163,74,0.35)]" />
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white tracking-tight">
              {title}
            </h3>
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400 mt-0.5">
              {productCount} sản phẩm sẵn hàng • Giao tươi trong 2 giờ
            </p>
          </div>
        </div>

        <Link
          to={viewMoreLink}
          className="btn-3d-white px-4 py-2 rounded-xl text-xs sm:text-[13px]"
        >
          <span>Xem tất cả ({productCount})</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* 4-Column / 5-Column Responsive 3D Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {products.map(product => (
          <ProductCard
            key={`${category}-${(product as any)._id || product.id}`}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
