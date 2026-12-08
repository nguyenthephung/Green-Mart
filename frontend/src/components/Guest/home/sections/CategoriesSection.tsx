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

const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  getProductsByCategory,
  handleAddToCart,
  sections,
}) => {
  const navigate = useNavigate();

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14 mb-16">
      {/* 3D Tactile Department Tiles Shelf (Like Instacart / Blinkit) */}
      {sections.length > 0 && (
        <div>
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
                Quầy hàng chuyên biệt
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-1">
                Đi chợ theo ngành hàng
              </h2>
            </div>
            <button
              onClick={() => navigate('/category')}
              className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Tất cả ngành hàng</span>
              <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {sections.map(cfg => (
              <Tilt3DCard
                key={`tile-${cfg.id}`}
                maxTilt={7}
                onClick={() => navigate(cfg.viewMoreLink)}
                className="card-3d card-3d-hover p-3 cursor-pointer flex flex-col justify-between group"
              >
                <div className="pedestal-3d h-24 w-full overflow-hidden rounded-xl">
                  <img
                    src={getCategoryPhoto(cfg.title)}
                    alt={cfg.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-300"
                  />
                </div>
                <div className="pt-2.5">
                  <h3 className="text-[13px] font-extrabold text-stone-900 dark:text-white line-clamp-2 leading-snug group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {cfg.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 mt-0.5">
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
