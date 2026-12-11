import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../ProductCard';

interface SaleSectionProps {
  saleProducts: any[];
  handleAddToCart: (product: any, event?: React.MouseEvent) => void;
}

const SaleSection: React.FC<SaleSectionProps> = ({ saleProducts, handleAddToCart }) => {
  if (!saleProducts.length) return null;

  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-14">
      <div className="rounded-3xl p-5 sm:p-7 bg-[#F6EED8] dark:bg-[#22251C] border border-[#252721]/12 dark:border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#DC6035] text-white text-[11px] font-extrabold uppercase tracking-wider">
              Tiết kiệm mỗi ngày
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#252721] dark:text-white mt-2">
              Sản phẩm đang giảm giá
            </h2>
          </div>

          <Link
            to="/category?sale=true"
            className="btn-mustard px-4 py-2 rounded-xl text-xs sm:text-sm"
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
