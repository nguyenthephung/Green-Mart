import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useBannerStore } from '../../../../stores/useBannerStore';
import { useCategoryStore } from '../../../../stores/useCategoryStore';
import BannerImage from '../../../ui/BannerImage';

interface CategoryBannerProps {
  categoryId?: string;
  className?: string;
}

export default function CategoryBanner({ categoryId, className = '' }: CategoryBannerProps) {
  const { fetchBanners, incrementClickCount } = useBannerStore();
  const { categories } = useCategoryStore();
  const [categoryBanners, setCategoryBanners] = useState<any[]>([]);

  useEffect(() => {
    const loadBanners = async () => {
      try {
        await fetchBanners('category', true);
        let banners = useBannerStore
          .getState()
          .banners.filter((b: any) => b.position === 'category' && b.isActive);
        if (categoryId) {
          banners = banners.filter((b: any) => b.categoryId === categoryId);
        }
        banners.sort((a: any, b: any) => (a.priority || 999) - (b.priority || 999));
        setCategoryBanners(banners);
      } catch {
        // silent
      }
    };
    loadBanners();
  }, [fetchBanners, categoryId]);

  if (categoryBanners.length === 0) return null;

  const handleClick = async (banner: any) => {
    try {
      await incrementClickCount(banner._id);
    } catch {
      // ignore
    }
    if (banner.linkUrl) {
      window.open(banner.linkUrl, '_blank');
    }
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categoryBanners.slice(0, 3).map((banner, index) => {
          const linkedCategory = categories.find(cat => cat.id === banner.categoryId);
          return (
            <div
              key={banner._id || index}
              onClick={() => handleClick(banner)}
              className="group card-3d card-3d-hover overflow-hidden relative h-56 cursor-pointer"
            >
              <BannerImage
                src={banner.imageUrl}
                alt={banner.title || `Banner ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                {banner.title && (
                  <h3 className="font-display text-lg font-extrabold leading-snug">{banner.title}</h3>
                )}
                {banner.description && (
                  <p className="text-xs text-white/85 line-clamp-1 mt-1">{banner.description}</p>
                )}
                {linkedCategory && (
                  <Link
                    to={`/category/${encodeURIComponent(linkedCategory.name)}`}
                    onClick={e => e.stopPropagation()}
                    className="inline-flex items-center gap-1 mt-2.5 text-xs font-bold text-emerald-300 hover:text-white"
                  >
                    <span>{linkedCategory.name}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
