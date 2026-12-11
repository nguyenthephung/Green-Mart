import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import CategorySection from '../CategorySection';
import Tilt3DCard from '../../../ui/Tilt3DCard';

import meatImg from '../../../../assets/category-hero/meat.jpg';
import vegImg from '../../../../assets/category-hero/vegetables.jpg';
import fruitImg from '../../../../assets/category-hero/fruits.jpg';
import drinkImg from '../../../../assets/category-hero/drink.jpg';
import milkImg from '../../../../assets/category-hero/milk.jpg';
import snackImg from '../../../../assets/category-hero/snack.jpg';
import spiceImg from '../../../../assets/category-hero/spices.jpg';
import dryImg from '../../../../assets/category-hero/dryfood.jpg';

interface CategorySectionConfig {
  title: string;
  category: string;
  id: string;
  titleClass?: string;
  viewMoreLink: string;
  productCount: number;
}

interface CategoriesSectionProps {
  getProductsByCategory: (category: string) => any[];
  handleAddToCart: (product: any, event?: React.MouseEvent) => void;
  products: any[];
  sections: CategorySectionConfig[];
}

function getCategoryPhoto(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('thịt') || lower.includes('cá') || lower.includes('hải sản')) return meatImg;
  if (lower.includes('rau') || lower.includes('nấm') || lower.includes('củ')) return vegImg;
  if (lower.includes('trái cây') || lower.includes('hoa quả')) return fruitImg;
  if (lower.includes('bia') || lower.includes('nước') || lower.includes('uống')) return drinkImg;
  if (lower.includes('sữa') || lower.includes('kem') || lower.includes('phô mai')) return milkImg;
  if (lower.includes('bánh') || lower.includes('kẹo') || lower.includes('snack')) return snackImg;
  if (lower.includes('gia vị') || lower.includes('dầu') || lower.includes('chấm')) return spiceImg;
  return dryImg;
}

const TILE_PALETTE = [
  'bg-[#F7E3AC]',
  'bg-[#E4B65E]',
  'bg-[#A7BF5E]',
  'bg-[#DC8458]',
  'bg-[#F4C44E]',
  'bg-[#EFE5C8]',
];

const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  getProductsByCategory,
  handleAddToCart,
  sections,
}) => {
  const navigate = useNavigate();

  return (
    <div id="store-shelves" className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14 mb-12">
      {/* Warm Pastel Department Tiles */}
      {sections.length > 0 && (
        <div>
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#1F5C3A] dark:text-[#A7BF5E]">
                Quầy hàng tươi mỗi ngày
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-[#252721] dark:text-white mt-0.5">
                Đi chợ theo ngành hàng
              </h2>
            </div>
            <button
              onClick={() => navigate('/category')}
              className="text-xs sm:text-sm font-extrabold text-[#1F5C3A] dark:text-[#F4C44E] underline underline-offset-4 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Xem tất cả</span>
              <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {sections.map((cfg, idx) => (
              <Tilt3DCard
                key={`tile-${cfg.id}`}
                maxTilt={6}
                onClick={() => navigate(cfg.viewMoreLink)}
                className={`${TILE_PALETTE[idx % TILE_PALETTE.length]} rounded-2xl p-3 cursor-pointer flex flex-col justify-between border border-[#252721]/15 shadow-sm hover:shadow-md transition-shadow group text-[#252721]`}
              >
                <div className="h-24 w-full overflow-hidden rounded-xl bg-white/40">
                  <img
                    src={getCategoryPhoto(cfg.title)}
                    alt={cfg.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="pt-2.5">
                  <h3 className="text-[13px] font-extrabold line-clamp-2 leading-snug">
                    {cfg.title}
                  </h3>
                  <p className="text-[11px] font-bold opacity-75 mt-0.5">
                    {cfg.productCount} mặt hàng
                  </p>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      )}

      {/* Product Shelves by Category */}
      <div className="space-y-14">
        {sections.map(cfg => (
          <CategorySection
            key={cfg.id}
            title={cfg.title}
            category={cfg.category}
            products={getProductsByCategory(cfg.category)}
            onAddToCart={handleAddToCart}
            viewMoreLink={cfg.viewMoreLink}
            productCount={cfg.productCount}
          />
        ))}
      </div>
    </div>
  );
};

export default CategoriesSection;
