import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  ShieldCheck,
  Leaf,
  Flame,
  Truck,
  Star,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from 'lucide-react';
import { useBannerStore } from '../../../../stores/useBannerStore';
import { useProductStore } from '../../../../stores/useProductStore';
import Tilt3DCard from '../../../ui/Tilt3DCard';
import fruitsHero from '../../../../assets/category-hero/fruits.jpg';
import vegHero from '../../../../assets/category-hero/vegetables.jpg';
import meatHero from '../../../../assets/category-hero/meat.jpg';

interface HeroSectionProps {
  isScrolling?: boolean;
}

const TRUST_PILLARS = [
  {
    icon: Clock,
    title: 'Giao siêu tốc 2 Giờ',
    desc: 'Đóng gói lạnh chuẩn nhiệt độ tới tận bếp',
    accent: 'bg-emerald-600 text-white shadow-[0_3px_0_#115e3b]',
  },
  {
    icon: Leaf,
    title: '100% Chuẩn VietGAP',
    desc: 'Thu hoạch mới mỗi sáng từ nông trại Đà Lạt',
    accent: 'bg-[#0F3D2E] text-emerald-300 shadow-[0_3px_0_#071f17]',
  },
  {
    icon: RefreshCw,
    title: 'Đổi trả miễn phí 7 ngày',
    desc: 'Hoàn tiền ngay nếu sản phẩm không tươi ngon',
    accent: 'bg-amber-500 text-white shadow-[0_3px_0_#b45309]',
  },
  {
    icon: ShieldCheck,
    title: 'Kiểm định nguồn gốc',
    desc: 'Truy xuất rõ ràng từng lô thịt, cá, rau củ',
    accent: 'bg-stone-800 text-white shadow-[0_3px_0_#1c1917]',
  },
];

const HeroSection: React.FC<HeroSectionProps> = () => {
  const navigate = useNavigate();
  const { fetchBanners, incrementClickCount } = useBannerStore();
  const products = useProductStore(state => state.products);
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
        // Fallback showcase handles offline / empty banner state seamlessly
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

  // Pick 3 real products with images for 3D floating stage cards
  const showcaseProducts = useMemo(() => {
    const active = products.filter((p: any) => p.status === 'active' && p.image);
    if (active.length >= 3) return active.slice(0, 3);
    return [
      {
        id: '1',
        name: 'Rau củ hữu cơ Đà Lạt',
        price: 39000,
        unit: 'combo',
        image: vegHero,
      },
      {
        id: '2',
        name: 'Trái cây tươi theo mùa',
        price: 65000,
        unit: 'kg',
        image: fruitsHero,
      },
      {
        id: '3',
        name: 'Thịt sạch nhập khẩu chuẩn lạnh',
        price: 89000,
        unit: 'khay',
        image: meatHero,
      },
    ];
  }, [products]);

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
    navigate('/category');
  };

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
      {/* 12-Column Modern Retail 3D Bento Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Main 8-Column Interactive 3D Hero Stage */}
        <Tilt3DCard
          maxTilt={4}
          scale={1.006}
          className="lg:col-span-8 rounded-[28px] overflow-hidden bg-[#0F3D2E] text-white shadow-[0_6px_0_#08241B,0_24px_48px_-12px_rgba(15,61,46,0.38)] border border-emerald-400/15"
        >
          {/* Optional DB Banner Backdrop with Studio Lighting Blend */}
          {activeBanner?.imageUrl && (
            <img
              src={activeBanner.imageUrl}
              alt={activeBanner.title || 'GreenMart'}
              className="absolute inset-0 w-full h-full object-cover opacity-28 mix-blend-luminosity pointer-events-none"
            />
          )}

          {/* Architectural Studio Lighting */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 82% 28%, rgba(52, 211, 153, 0.24) 0%, transparent 52%), radial-gradient(circle at 12% 90%, rgba(22, 163, 74, 0.22) 0%, transparent 48%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 p-7 sm:p-10 lg:p-11 items-center min-h-[380px] sm:min-h-[430px]">
            {/* Editorial Copy Block */}
            <div className="md:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/15 text-xs font-bold tracking-wide text-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>THU HOẠCH MỚI MỖI SÁNG • GIAO TẬN BẾP 2H</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.12] tracking-tight text-white">
                {activeBanner?.title ? (
                  activeBanner.title
                ) : (
                  <>
                    Thực phẩm tươi sạch{' '}
                    <span className="text-emerald-300">chuẩn nông trại</span> cho bữa cơm nhà
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed max-w-xl">
                {activeBanner?.description ||
                  'Tuyển chọn thịt cá nhập khẩu bảo quản lạnh 0–4°C, rau củ hữu cơ Đà Lạt và trái cây đầu mùa. Đặt online nhanh gọn, cam kết hoàn tiền 100% nếu không tươi.'}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={handlePrimaryCTA}
                  className="btn-3d-green px-6 py-3.5 rounded-2xl text-sm sm:text-base"
                >
                  <span>{activeBanner?.buttonText || 'Đi chợ ngay'}</span>
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={() => navigate('/flash-sale')}
                  className="px-5 py-3.5 rounded-2xl text-sm font-bold bg-white/10 hover:bg-white/18 text-white border border-white/20 backdrop-blur-sm transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <Flame size={16} className="text-amber-300 fill-amber-300" />
                  <span>Săn Deal Giờ Vàng</span>
                </button>
              </div>

              {/* Live Metrics Strip */}
              <div className="pt-3 flex items-center gap-6 text-xs text-emerald-100/80">
                <div className="flex items-center gap-1.5">
                  <Star size={14} className="text-amber-300 fill-amber-300" />
                  <span className="font-bold text-white">4.9/5</span>
                  <span>(12.4k đánh giá)</span>
                </div>
                <div className="h-3.5 w-px bg-white/20" />
                <div className="flex items-center gap-1.5">
                  <Truck size={14} className="text-emerald-300" />
                  <span>Miễn phí giao đơn từ 300K</span>
                </div>
              </div>
            </div>

            {/* Right 3D Floating Produce Showcase Stack */}
            <div className="md:col-span-5 relative hidden md:flex items-center justify-center h-[320px]">
              {/* Studio Back Disc */}
              <div className="absolute w-64 h-64 rounded-full bg-gradient-to-tr from-emerald-400/20 to-white/10 blur-xs border border-white/10" />

              {/* Primary 3D Floating Product Card */}
              {showcaseProducts[0] && (
                <div
                  onClick={() =>
                    showcaseProducts[0].id && String(showcaseProducts[0].id).length > 3
                      ? navigate(`/productdetail/${showcaseProducts[0].id}`)
                      : navigate('/category')
                  }
                  style={{ transform: 'translateZ(36px)' }}
                  className="relative z-20 w-56 bg-white text-stone-900 rounded-3xl p-3.5 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.45),0_4px_0_#dcdad0] border border-white cursor-pointer animate-float-slow"
                >
                  <div className="relative h-36 rounded-2xl overflow-hidden bg-[#F4F3ED]">
                    <img
                      src={showcaseProducts[0].image}
                      alt={showcaseProducts[0].name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#0F3D2E] text-white">
                      Tươi mỗi ngày
                    </span>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs font-bold text-stone-800 line-clamp-1">
                      {showcaseProducts[0].name}
                    </p>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-sm font-black text-emerald-700">
                        {Number(showcaseProducts[0].price || 45000).toLocaleString('vi-VN')}₫
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800">
                        + Chọn
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Secondary 3D Floating Mini Card Top-Right */}
              {showcaseProducts[1] && (
                <div
                  onClick={() =>
                    showcaseProducts[1].id && String(showcaseProducts[1].id).length > 3
                      ? navigate(`/productdetail/${showcaseProducts[1].id}`)
                      : navigate('/category')
                  }
                  style={{ transform: 'translateZ(20px) rotate(6deg)' }}
                  className="absolute -top-2 -right-2 z-30 w-36 bg-white/95 backdrop-blur-md text-stone-900 rounded-2xl p-2.5 shadow-[0_16px_32px_-8px_rgba(0,0,0,0.4),0_3px_0_#dcdad0] cursor-pointer hover:scale-105 transition-transform"
                >
                  <img
                    src={showcaseProducts[1].image}
                    alt={showcaseProducts[1].name}
                    className="w-full h-20 object-cover rounded-xl bg-stone-100"
                  />
                  <p className="text-[11px] font-bold mt-1.5 line-clamp-1">
                    {showcaseProducts[1].name}
                  </p>
                  <p className="text-[11px] font-extrabold text-emerald-700">
                    {Number(showcaseProducts[1].price || 59000).toLocaleString('vi-VN')}₫
                  </p>
                </div>
              )}

              {/* Tertiary 3D Floating Badge Bottom-Left */}
              <div
                style={{ transform: 'translateZ(45px)' }}
                className="absolute bottom-2 -left-3 z-30 bg-[#FAF9F5] text-stone-900 px-3.5 py-2.5 rounded-2xl shadow-[0_14px_28px_rgba(0,0,0,0.35),0_3px_0_#d6d3c9] flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-xs">
                  0°C
                </div>
                <div className="leading-tight">
                  <div className="text-[11px] font-extrabold text-stone-900">Chuỗi lạnh chuẩn</div>
                  <div className="text-[10px] text-stone-500 font-medium">Giữ trọn vị tự nhiên</div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide Controls when multiple DB banners exist */}
          {heroBanners.length > 1 && (
            <div className="relative z-20 px-7 pb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {heroBanners.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === currentSlide ? 'w-8 bg-emerald-400' : 'w-2 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setCurrentSlide((currentSlide - 1 + heroBanners.length) % heroBanners.length)
                  }
                  className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                  aria-label="Banner trước"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => setCurrentSlide((currentSlide + 1) % heroBanners.length)}
                  className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                  aria-label="Banner tiếp"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </Tilt3DCard>

        {/* Right 4-Column Stacked 3D Promo Bento Cards */}
        <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
          {/* Top 3D Card: Seasonal Organic Produce */}
          <Tilt3DCard
            maxTilt={6}
            onClick={() => navigate('/category?sale=true')}
            className="card-3d p-6 bg-gradient-to-br from-[#FFF8EE] to-[#F7ECDC] dark:from-[#231D16] dark:to-[#1B1712] border-amber-900/10 cursor-pointer flex flex-col justify-between overflow-hidden min-h-[200px]"
          >
            <div className="relative z-10 max-w-[65%]">
              <span className="inline-block px-2.5 py-1 rounded-lg bg-orange-600 text-white text-[11px] font-extrabold uppercase tracking-wider shadow-[0_2px_0_#9a3412]">
                Ưu đãi tới -35%
              </span>
              <h2 className="font-display text-xl font-extrabold text-stone-900 dark:text-white mt-3 leading-snug">
                Nông sản & Trái cây đầu mùa
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-300 mt-1.5 font-medium">
                Ngọt tự nhiên, tuyển chọn trực tiếp mỗi ngày
              </p>
            </div>

            <div className="relative z-10 mt-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-700 dark:text-orange-400">
                <span>Xem kệ khuyến mãi</span>
                <ArrowRight size={14} />
              </span>
            </div>

            {/* 3D Pedestal Produce Cutout */}
            <div className="absolute -right-4 -bottom-4 w-36 h-36 rounded-3xl overflow-hidden shadow-[0_14px_28px_rgba(154,52,18,0.22)] border-4 border-white dark:border-stone-800 rotate-[-6deg]">
              <img src={fruitsHero} alt="Trái cây tươi" className="w-full h-full object-cover" />
            </div>
          </Tilt3DCard>

          {/* Bottom 3D Card: Fresh Meat & Seafood Cold-Chain */}
          <Tilt3DCard
            maxTilt={6}
            onClick={() => navigate('/category')}
            className="card-3d p-6 bg-gradient-to-br from-[#EEF6F0] to-[#DFEFE4] dark:from-[#16241D] dark:to-[#121D17] border-emerald-900/10 cursor-pointer flex flex-col justify-between overflow-hidden min-h-[200px]"
          >
            <div className="relative z-10 max-w-[65%]">
              <span className="inline-block px-2.5 py-1 rounded-lg bg-[#0F3D2E] text-emerald-200 text-[11px] font-extrabold uppercase tracking-wider shadow-[0_2px_0_#071f17]">
                Thịt & Hải sản tươi
              </span>
              <h2 className="font-display text-xl font-extrabold text-stone-900 dark:text-white mt-3 leading-snug">
                Thịt sạch chuẩn mát 0–4°C
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-300 mt-1.5 font-medium">
                Đóng khay vệ sinh, sơ chế sẵn tiện lợi
              </p>
            </div>

            <div className="relative z-10 mt-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                <span>Khám phá quầy thịt cá</span>
                <ArrowRight size={14} />
              </span>
            </div>

            <div className="absolute -right-4 -bottom-4 w-36 h-36 rounded-3xl overflow-hidden shadow-[0_14px_28px_rgba(15,61,46,0.22)] border-4 border-white dark:border-stone-800 rotate-[5deg]">
              <img src={meatHero} alt="Thịt sạch tươi" className="w-full h-full object-cover" />
            </div>
          </Tilt3DCard>
        </div>
      </div>

      {/* 3D Tactile Value Pillars Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-5">
        {TRUST_PILLARS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="card-3d px-4 py-3.5 flex items-center gap-3.5 bg-white dark:bg-[#161D1A]"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.accent}`}
              >
                <Icon size={18} strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <h3 className="text-[13px] font-extrabold text-stone-900 dark:text-white truncate">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 truncate mt-0.5">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HeroSection;
