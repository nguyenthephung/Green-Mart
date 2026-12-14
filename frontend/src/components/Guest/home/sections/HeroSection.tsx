import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useBannerStore } from '../../../../stores/useBannerStore';
import { optimizeImageUrl } from '../../../../utils/imageOptimizer';
import heroFruitsClean from '../../../../assets/category-hero/fruits.jpg';

interface HeroSectionProps {
  isScrolling?: boolean;
}

const MARQUEE_ITEMS = [
  'Giao siêu tốc 2H nội thành',
  '100% Nông sản sạch VietGAP',
  'Freeship đơn từ 300.000₫',
  'Đổi trả miễn phí 7 ngày',
  'Thu hoạch mới mỗi sáng',
  'Chuỗi lạnh bảo quản 0–4°C',
  'Không chất bảo quản',
];

const HeroSection: React.FC<HeroSectionProps> = () => {
  const navigate = useNavigate();
  const { fetchBanners, incrementClickCount } = useBannerStore();
  const [heroBanners, setHeroBanners] = useState<any[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const loadHeroBanners = async () => {
      try {
        await fetchBanners('hero', true);
        const state = useBannerStore.getState();
        const active = state.banners
          .filter((b: any) => b.position === 'hero' && b.isActive)
          .sort((a: any, b: any) => a.priority - b.priority);
        setHeroBanners(active);
      } catch {
        // Fallback hero image renders automatically
      }
    };
    loadHeroBanners();
  }, [fetchBanners]);

  useEffect(() => {
    if (heroBanners.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % heroBanners.length);
      }, 6500);
      return () => clearInterval(timer);
    }
  }, [heroBanners.length]);

  const activeBanner = heroBanners[currentSlide];

  const handlePrimaryCTA = async () => {
    if (activeBanner) {
      try {
        await incrementClickCount(activeBanner._id);
      } catch {
        // ignore analytics error
      }
      if (activeBanner.linkUrl) {
        if (activeBanner.linkUrl.startsWith('http')) {
          window.location.href = activeBanner.linkUrl;
        } else {
          navigate(activeBanner.linkUrl);
        }
        return;
      }
    }
    const shelvesEl = document.getElementById('store-shelves');
    if (shelvesEl) {
      shelvesEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/category');
    }
  };

  return (
    <section className="w-full">
      {/* Full-Bleed Edge-to-Edge Food Photography Hero matching Misfits Market proportions */}
      <div className="relative w-full h-[500px] sm:h-[580px] lg:h-[calc(100vh-110px)] min-h-[480px] max-h-[720px] overflow-hidden bg-[#2E2A22]">
        <img
          src={
            activeBanner?.imageUrl
              ? optimizeImageUrl(activeBanner.imageUrl, 1600)
              : heroFruitsClean
          }
          alt={activeBanner?.title || 'GreenMart Fresh & Organic'}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(20, 22, 16, 0.54) 0%, rgba(20, 22, 16, 0.34) 65%, rgba(20, 22, 16, 0.44) 100%)',
          }}
        />

        <div className="relative z-10 h-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center text-white">
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-black leading-[1.08] tracking-tight drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)] max-w-3xl">
            {activeBanner?.title || 'Thực phẩm chọn vị, giữ trọn tươi ngon'}
          </h1>

          <p className="mt-4 text-sm sm:text-base lg:text-lg font-medium text-white/95 max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
            {activeBanner?.description ||
              'Nông sản sạch chuẩn VietGAP, thịt cá nhập khẩu bảo quản lạnh — giao tận bếp trong 2 giờ.'}
          </p>

          <div className="mt-7">
            <button
              onClick={handlePrimaryCTA}
              className="btn-mustard px-9 py-3.5 rounded-xl text-sm sm:text-base"
            >
              {activeBanner?.buttonText || 'Đi chợ ngay'}
            </button>
          </div>
        </div>

        {heroBanners.length > 1 && (
          <>
            <button
              onClick={() =>
                setCurrentSlide((currentSlide - 1 + heroBanners.length) % heroBanners.length)
              }
              aria-label="Banner trước"
              className="absolute left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#252721] flex items-center justify-center shadow-md cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => setCurrentSlide((currentSlide + 1) % heroBanners.length)}
              aria-label="Banner tiếp"
              className="absolute right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#252721] flex items-center justify-center shadow-md cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {/* Full-Width Golden Mustard Marquee Strip */}
      <div className="w-full bg-[#F4C44E] text-[#252721] border-y border-[#252721]/15 overflow-hidden py-2.5 select-none">
        <div className="animate-marquee text-xs sm:text-[13px] font-extrabold tracking-wide">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-5 px-4 whitespace-nowrap">
              <span>{item}</span>
              <span className="opacity-70">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
