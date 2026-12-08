import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import ProductCard from '../ProductCard';

interface FeaturedProductsSectionProps {
  featuredProducts: any[];
  handleAddToCart: (product: any, event?: React.MouseEvent) => void;
}

const FeaturedProductsSection: React.FC<FeaturedProductsSectionProps> = ({
  featuredProducts,
  handleAddToCart,
}) => {
  if (!featuredProducts || featuredProducts.length === 0) return null;

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 mb-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            <Sparkles size={13} />
            <span>Best Sellers</span>
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-1">
            Sản phẩm được chọn mua nhiều nhất
          </h2>
        </div>

        <Link
          to="/category?featured=true"
          className="btn-3d-white px-4 py-2.5 rounded-xl text-xs sm:text-sm"
        >
          <span>Khám phá thêm</span>
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {featuredProducts.slice(0, 8).map(product => (
          <ProductCard
            key={product.id}
            product={{
              id: product.id,
              name: product.name,
              price: product.price,
              salePrice: product.salePrice,
              isSale: product.isSale,
              image: product.image,
              category: product.category,
              unit: product.unit || '',
              averageRating: product.averageRating,
              totalRatings: product.totalRatings,
            }}
            onAddToCart={handleAddToCart}
            showHotBadge={true}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProductsSection;
