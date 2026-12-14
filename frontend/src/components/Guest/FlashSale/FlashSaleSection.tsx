import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFlashSaleStore } from '../../../stores/useFlashSaleStore';
import { Flame, ArrowRight, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { optimizeImageUrl } from '../../../utils/imageOptimizer';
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
      <div className="rounded-3xl p-6 sm:p-8 bg-[#DC8458] text-[#252721] border-2 border-[#252721] shadow-[0_5px_0_#252721]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#252721] text-[#F4C44E] font-extrabold text-xs uppercase tracking-wider">
              <Flame size={14} className="fill-current" />
              <span>Flash Deal</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-black text-[#252721]">
              {currentFlashSale.name}
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#252721]">
              Kết thúc sau
            </span>
            <div className="flex items-center gap-1 font-mono font-extrabold text-sm">
              <span className="px-2.5 py-1 rounded-lg bg-[#FDF9EE] border border-[#252721] text-[#252721]">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span>:</span>
              <span className="px-2.5 py-1 rounded-lg bg-[#FDF9EE] border border-[#252721] text-[#252721]">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span>:</span>
              <span className="px-2.5 py-1 rounded-lg bg-[#F4C44E] border border-[#252721] text-[#252721]">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleProducts.map(item => {
            const remaining = (item.quantity || 0) - (item.sold || 0);
            const soldPct =
              item.quantity > 0
                ? Math.min(100, Math.round(((item.sold || 0) / item.quantity) * 100))
                : 0;

            return (
              <div
                key={`flash-${item.productId}`}
                onClick={() => handleProductClick(item.productId, item)}
                className="card-3d card-3d-hover p-3.5 bg-[#FDF9EE] text-[#252721] cursor-pointer flex flex-col border border-[#252721]/15"
              >
                <div className="pedestal-3d relative aspect-square overflow-hidden p-2 mb-3">
                  <img
                    src={optimizeImageUrl(item.product?.image, 400) || '/logo.jpg'}
                    alt={item.product?.name || 'Flash Deal'}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <span className="absolute top-2 left-2 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg bg-[#252721] text-[#F4C44E] text-[11px] font-extrabold">
                    <Zap size={10} className="fill-current" />-{item.discountPercentage || 0}%
                  </span>
                </div>

                <h3 className="text-sm font-extrabold line-clamp-2 min-h-[38px]">
                  {item.product?.name || 'Sản phẩm giá sốc'}
                </h3>

                <div className="mt-2 flex items-baseline gap-2 flex-wrap">
                  <span className="text-base sm:text-lg font-black text-[#C85028]">
                    {Number(item.flashSalePrice || 0).toLocaleString('vi-VN')}₫
                  </span>
                  <span className="text-xs text-[#78786A] line-through">
                    {Number(item.originalPrice || 0).toLocaleString('vi-VN')}₫
                  </span>
                </div>

                <div className="mt-3 space-y-1">
                  <div className="w-full h-2 rounded-full bg-[#EFE5C8] overflow-hidden border border-[#252721]/10">
                    <div
                      className="h-full rounded-full bg-[#DC6035]"
                      style={{ width: `${Math.max(15, soldPct)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] font-bold text-[#5A5B50]">
                    <span>Đã bán {item.sold || 0}</span>
                    <span className="text-[#B55428]">Còn {remaining}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {availableProducts.length > productsPerView && (
              <>
                <button
                  onClick={() => setCurrentProductIndex(i => Math.max(0, i - 1))}
                  disabled={currentProductIndex === 0}
                  className="btn-3d-white w-9 h-9 rounded-xl disabled:opacity-40"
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
                  className="btn-3d-white w-9 h-9 rounded-xl disabled:opacity-40"
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}
          </div>

          <button
            onClick={() => navigate('/flash-sale')}
            className="btn-mustard px-5 py-2.5 rounded-xl text-xs sm:text-sm"
          >
            <span>Xem trọn bộ Flash Deal</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FlashSaleSection;
