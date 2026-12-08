import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useBannerStore } from '../../../../stores/useBannerStore';

interface SaleBannerProps {
  className?: string;
}

export default function SaleBanner({ className = '' }: SaleBannerProps) {
  const { fetchBanners, incrementClickCount } = useBannerStore();
  const [banners, setBanners] = useState<any[]>([]);
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const loadBanners = async () => {
      try {
        await fetchBanners('sale', true);
        const saleBanners = useBannerStore
          .getState()
          .banners.filter((b: any) => b.position === 'sale' && b.isActive)
          .sort((a: any, b: any) => (a.priority || 999) - (b.priority || 999));
        setBanners(saleBanners);
      } catch {
        // silent fallback
      }
    };
    loadBanners();
  }, [fetchBanners]);

  useEffect(() => {
    if (banners.length > 1) {
      const interval = setInterval(() => {
        setCurrentBanner(prev => (prev + 1) % banners.length);
      }, 5500);
      return () => clearInterval(interval);
    }
  }, [banners.length]);

  if (banners.length === 0) return null;
  const banner = banners[currentBanner];

  const handleClick = async () => {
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
      <div className="card-3d overflow-hidden bg-[#0F3D2E] text-white grid grid-cols-1 md:grid-cols-12 items-center">
        <div className="md:col-span-7 p-6 sm:p-9 space-y-3">
          <span className="inline-block px-2.5 py-1 rounded-lg bg-orange-500 text-white text-[11px] font-extrabold uppercase tracking-wider">
            Ưu đãi đặc biệt
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
            {banner.title}
          </h3>
          {banner.description && (
            <p className="text-sm text-emerald-100/85 max-w-xl leading-relaxed">
              {banner.description}
            </p>
          )}
          <div className="pt-2">
            <button onClick={handleClick} className="btn-3d-orange px-5 py-2.5 rounded-xl text-sm">
              <span>{banner.buttonText || 'Khám phá ngay'}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
        <div className="md:col-span-5 h-52 md:h-64 relative overflow-hidden">
          <img src={banner.imageUrl} alt={banner.title} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}
