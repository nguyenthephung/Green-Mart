import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Tag } from 'lucide-react';
import ProductCard from '../ProductCard';

interface SaleSectionProps {
  saleProducts: any[];
  handleAddToCart: (product: any, event?: React.MouseEvent) => void;
}

const SaleSection: React.FC<SaleSectionProps> = ({ saleProducts, handleAddToCart }) => {
  if (!saleProducts.length) return null;

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 mb-14">
      <div className="rounded-[28px] p-5 sm:p-7 bg-gradient-to-b from-[#FFF6EE] to-[#FDFBF7] dark:from-[#1F1915] dark:to-[#161B19] border border-orange-900/10 dark:border-orange-400/15 shadow-[0_12px_32px_-12px_rgba(154,52,18,0.1)]">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-extrabold uppercase tracking-wider shadow-[0_2px_0_#9f1239]">
              <Tag size={12} />
              <span>Giá tốt mỗi ngày</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-2.5">
              Ưu đãi tiết kiệm hôm nay
            </h2>
          </div>

          <Link
            to="/category?sale=true"
            className="btn-3d-orange px-4 py-2.5 rounded-xl text-xs sm:text-sm"
          >
            <span>Xem tất cả ưu đãi</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {saleProducts.slice(0, 8).map(product => (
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
              showSaleBadge={true}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SaleSection;
