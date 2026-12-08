import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFlashSaleStore } from '../../../stores/useFlashSaleStore';
import { Flame, ArrowRight, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import type { FlashSale } from '../../../types/FlashSale';

const FlashSaleSection: React.FC = () => {
  const navigate = useNavigate();
  const { activeFlashSales, fetchActiveFlashSales } = useFlashSaleStore();
  const [currentFlashSale, setCurrentFlashSale] = useState<FlashSale | null>(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const productsPerView = 4;

  useEffect(() => {
    fetchActiveFlashSales();
    const interval = setInterval(fetchActiveFlashSales, 30000);
    return () => clearInterval(interval);
  }, [fetchActiveFlashSales]);

  useEffect(() => {
    if (activeFlashSales.length > 0) {
      setCurrentFlashSale(activeFlashSales[0]);
    } else {
      setCurrentFlashSale(null);
    }
  }, [activeFlashSales]);

  useEffect(() => {
    if (!currentFlashSale) return;
    const updateTimer = () => {
      const difference = new Date(currentFlashSale.endTime).getTime() - Date.now();
      if (difference <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        hours: Math.floor(difference / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      });
    };
    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [currentFlashSale]);

  const availableProducts = currentFlashSale?.products
    ? currentFlashSale.products.filter(item => (item.quantity || 0) - (item.sold || 0) > 0)
    : [];

  if (!currentFlashSale || availableProducts.length === 0) {
    return null;
  }

  const visibleProducts = availableProducts.slice(
    currentProductIndex,
    currentProductIndex + productsPerView
  );

  const handleProductClick = (productId: string, item: any) => {
    if (!productId) return;
    navigate(`/productdetail/${productId}`, {
      state: {
        flashSale: {
          flashSaleId: currentFlashSale._id,
          flashSalePrice: item.flashSalePrice,
          originalPrice: item.originalPrice,
          discountPercentage: item.discountPercentage,
          quantity: item.quantity,
          sold: item.sold,
          endTime: currentFlashSale.endTime,
        },
      },
    });
  };

  return (
    <section className="mb-12">
      <div className="rounded-[28px] p-6 sm:p-8 bg-gradient-to-br from-[#23120E] via-[#3A1610] to-[#1D110E] text-white border border-orange-500/25 shadow-[0_6px_0_#140A07,0_24px_48px_-12px_rgba(154,52,18,0.4)] relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 88% 15%, rgba(249, 115, 22, 0.25) 0%, transparent 45%)',
          }}
        />

        <div className="relative z-10">
          {/* Header & 3D Flip-Clock Countdown */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-orange-600 text-white font-extrabold text-sm shadow-[0_3px_0_#9a3412]">
                <Flame size={16} className="fill-current" />
                <span>FLASH DEAL</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                {currentFlashSale.name}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-orange-200/80 uppercase tracking-wider">
                Kết thúc sau
              </span>
              <div className="flex items-center gap-1.5 font-mono font-extrabold text-sm">
                <span className="px-2.5 py-1.5 rounded-xl bg-white text-stone-900 shadow-[0_3px_0_#d6d3c9] min-w-[36px] text-center">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-orange-400">:</span>
                <span className="px-2.5 py-1.5 rounded-xl bg-white text-stone-900 shadow-[0_3px_0_#d6d3c9] min-w-[36px] text-center">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-orange-400">:</span>
                <span className="px-2.5 py-1.5 rounded-xl bg-orange-500 text-white shadow-[0_3px_0_#9a3412] min-w-[36px] text-center">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleProducts.map(item => {
              const remaining = (item.quantity || 0) - (item.sold || 0);
              const soldPct =
                item.quantity > 0 ? Math.min(100, Math.round(((item.sold || 0) / item.quantity) * 100)) : 0;

              return (
                <div
                  key={`flash-${item.productId}`}
                  onClick={() => handleProductClick(item.productId, item)}
                  className="card-3d card-3d-hover p-3.5 bg-white text-stone-900 cursor-pointer flex flex-col"
                >
                  <div className="pedestal-3d relative aspect-square overflow-hidden p-2 mb-3">
                    <img
                      src={item.product?.image || '/logo.jpg'}
                      alt={item.product?.name || 'Flash Deal'}
                      className="w-full h-full object-cover rounded-xl"
                    />
                    <span className="absolute top-2 left-2 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg bg-orange-600 text-white text-[11px] font-extrabold shadow-[0_2px_0_#9a3412]">
                      <Zap size={10} className="fill-current" />-{item.discountPercentage || 0}%
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-stone-900 line-clamp-2 min-h-[38px]">
                    {item.product?.name || 'Sản phẩm giá sốc'}
                  </h3>

                  <div className="mt-2 flex items-baseline gap-2 flex-wrap">
                    <span className="text-base sm:text-lg font-extrabold text-rose-600">
                      {Number(item.flashSalePrice || 0).toLocaleString('vi-VN')}₫
                    </span>
                    <span className="text-xs text-stone-400 line-through">
                      {Number(item.originalPrice || 0).toLocaleString('vi-VN')}₫
                    </span>
                  </div>

                  {/* Stock Progress */}
                  <div className="mt-3 space-y-1">
                    <div className="w-full h-2 rounded-full bg-orange-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-orange-500 to-rose-600"
                        style={{ width: `${Math.max(15, soldPct)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px] font-semibold text-stone-500">
                      <span>Đã bán {item.sold || 0}</span>
                      <span className="text-orange-700 font-bold">Còn {remaining}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {availableProducts.length > productsPerView && (
                <>
                  <button
                    onClick={() => setCurrentProductIndex(i => Math.max(0, i - 1))}
                    disabled={currentProductIndex === 0}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() =>
                      setCurrentProductIndex(i =>
                        Math.min(availableProducts.length - productsPerView, i + 1)
                      )
                    }
                    disabled={currentProductIndex >= availableProducts.length - productsPerView}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>

            <button
              onClick={() => navigate('/flash-sale')}
              className="btn-3d-orange px-5 py-2.5 rounded-xl text-xs sm:text-sm"
            >
              <span>Xem trọn bộ Flash Deal</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlashSaleSection;
