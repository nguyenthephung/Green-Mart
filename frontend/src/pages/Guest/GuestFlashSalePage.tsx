import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Clock, Zap, ArrowRight } from 'lucide-react';
import { useFlashSaleStore } from '../../stores/useFlashSaleStore';
import { optimizeImageUrl } from '../../utils/imageOptimizer';

const GuestFlashSalePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    activeFlashSales,
    upcomingFlashSales,
    loading,
    fetchActiveFlashSales,
    fetchUpcomingFlashSales,
  } = useFlashSaleStore();

  const [tab, setTab] = useState<'active' | 'upcoming'>('active');
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    fetchActiveFlashSales();
    fetchUpcomingFlashSales();
  }, [fetchActiveFlashSales, fetchUpcomingFlashSales]);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getTimeParts = (targetIso: string) => {
    const diff = Math.max(0, new Date(targetIso).getTime() - now);
    return {
      hours: Math.floor(diff / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
    };
  };

  const salesList = tab === 'active' ? activeFlashSales : upcomingFlashSales;

  return (
    <div className="min-h-screen bg-[#FDF9EE] dark:bg-[#171913]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Stage */}
        <div className="rounded-3xl p-7 sm:p-10 bg-[#DC8458] text-[#252721] border-2 border-[#252721] shadow-[0_5px_0_#252721] mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#252721] text-[#F4C44E] text-xs font-extrabold uppercase tracking-wider">
              <Flame size={14} className="fill-current" />
              <span>Khung giờ vàng mỗi ngày</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-black">
              Săn Flash Deal Thực Phẩm Tươi
            </h1>
            <p className="text-sm text-[#252721]/85 max-w-xl font-medium">
              Số lượng giới hạn theo từng khung giờ. Đặt nhanh để giữ mức giá ưu đãi tốt nhất trong
              ngày.
            </p>
          </div>

          <div className="inline-flex p-1.5 rounded-2xl bg-[#FDF9EE] border border-[#252721] w-fit">
            <button
              onClick={() => setTab('active')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                tab === 'active'
                  ? 'bg-[#F4C44E] text-[#252721] border border-[#252721]'
                  : 'text-[#5A5B50] hover:text-[#252721]'
              }`}
            >
              Đang diễn ra ({activeFlashSales.length})
            </button>
            <button
              onClick={() => setTab('upcoming')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                tab === 'upcoming'
                  ? 'bg-[#F4C44E] text-[#252721] border border-[#252721]'
                  : 'text-[#5A5B50] hover:text-[#252721]'
              }`}
            >
              Sắp mở bán ({upcomingFlashSales.length})
            </button>
          </div>
        </div>

        {/* Content */}
        {loading && salesList.length === 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="card-3d p-4 space-y-3 animate-pulse">
                <div className="aspect-square rounded-2xl bg-stone-200/70 dark:bg-white/8" />
                <div className="h-4 bg-stone-200/70 dark:bg-white/8 rounded w-3/4" />
                <div className="h-5 bg-stone-200/70 dark:bg-white/8 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : salesList.length === 0 ? (
          <div className="card-3d p-12 text-center max-w-lg mx-auto my-8 space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/12 text-orange-600 flex items-center justify-center mx-auto">
              <Clock size={26} />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
              {tab === 'active'
                ? 'Hiện chưa có khung giờ Flash Deal đang mở'
                : 'Chưa có lịch Flash Deal sắp tới'}
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Trong lúc chờ khung giờ vàng tiếp theo, bạn vẫn có thể săn hàng loạt thực phẩm đang
              giảm giá trực tiếp trên kệ khuyến mãi.
            </p>
            <button
              onClick={() => navigate('/category?sale=true')}
              className="btn-3d-orange px-6 py-3 rounded-2xl text-sm mx-auto"
            >
              <span>Xem kệ hàng đang giảm giá</span>
              <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {salesList.map((sale: any) => {
              const targetIso = tab === 'active' ? sale.endTime : sale.startTime;
              const time = getTimeParts(targetIso);
              const validProducts = (sale.products || []).filter(
                (p: any) => (p.quantity || 0) - (p.sold || 0) > 0
              );

              if (validProducts.length === 0) return null;

              return (
                <section key={sale._id} className="card-3d p-6 sm:p-7 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-200/80 dark:border-white/10">
                    <div>
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white">
                        {sale.name}
                      </h2>
                      <p className="text-xs font-semibold text-stone-500 mt-0.5">
                        Khung giờ:{' '}
                        {new Date(sale.startTime).toLocaleTimeString('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}{' '}
                        –{' '}
                        {new Date(sale.endTime).toLocaleTimeString('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-stone-500">
                        {tab === 'active' ? 'Kết thúc sau:' : 'Mở bán sau:'}
                      </span>
                      <div className="flex items-center gap-1 font-mono text-xs font-extrabold">
                        <span className="px-2.5 py-1.5 rounded-lg bg-[#0F3D2E] text-white">
                          {String(time.hours).padStart(2, '0')}
                        </span>
                        <span>:</span>
                        <span className="px-2.5 py-1.5 rounded-lg bg-[#0F3D2E] text-white">
                          {String(time.minutes).padStart(2, '0')}
                        </span>
                        <span>:</span>
                        <span className="px-2.5 py-1.5 rounded-lg bg-orange-600 text-white">
                          {String(time.seconds).padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                    {validProducts.map((item: any, idx: number) => {
                      const remaining = (item.quantity || 0) - (item.sold || 0);
                      const soldPct =
                        item.quantity > 0
                          ? Math.min(100, Math.round(((item.sold || 0) / item.quantity) * 100))
                          : 0;

                      return (
                        <div
                          key={`${sale._id}-${idx}`}
                          onClick={() => {
                            if (tab === 'active') {
                              navigate(`/productdetail/${item.productId}`, {
                                state: {
                                  flashSale: {
                                    flashSaleId: sale._id,
                                    flashSalePrice: item.flashSalePrice,
                                    originalPrice: item.originalPrice,
                                    discountPercentage: item.discountPercentage,
                                    quantity: item.quantity,
                                    sold: item.sold,
                                    endTime: sale.endTime,
                                  },
                                },
                              });
                            } else {
                              navigate(`/productdetail/${item.productId}`);
                            }
                          }}
                          className="card-3d card-3d-hover p-3.5 cursor-pointer flex flex-col"
                        >
                          <div className="pedestal-3d relative aspect-square overflow-hidden p-2 mb-3">
                            <img
                              src={optimizeImageUrl(item.product?.image, 400) || '/logo.jpg'}
                              alt={item.product?.name || 'Deal'}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover rounded-xl"
                            />
                            <span className="absolute top-2 left-2 inline-flex items-center gap-0.5 px-2.5 py-1 rounded-lg bg-orange-600 text-white text-[11px] font-extrabold shadow-[0_2px_0_#9a3412]">
                              <Zap size={11} className="fill-current" />-
                              {item.discountPercentage || 0}%
                            </span>
                          </div>

                          <h3 className="text-sm font-bold text-stone-900 dark:text-white line-clamp-2 min-h-[40px]">
                            {item.product?.name || 'Sản phẩm Flash Sale'}
                          </h3>

                          <div className="mt-2 flex items-baseline gap-2 flex-wrap">
                            <span className="text-lg font-extrabold text-rose-600 dark:text-rose-400">
                              {Number(item.flashSalePrice || 0).toLocaleString('vi-VN')}₫
                            </span>
                            <span className="text-xs text-stone-400 line-through">
                              {Number(item.originalPrice || 0).toLocaleString('vi-VN')}₫
                            </span>
                          </div>

                          <div className="mt-3 space-y-1.5">
                            <div className="w-full h-2 rounded-full bg-stone-200 dark:bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-rose-600"
                                style={{ width: `${Math.max(12, soldPct)}%` }}
                              />
                            </div>
                            <div className="flex justify-between text-[11px] font-semibold text-stone-500">
                              <span>Đã bán {item.sold || 0}</span>
                              <span className="text-orange-600 font-bold">Còn {remaining}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="btn-3d-orange w-full py-2.5 rounded-xl text-xs mt-3"
                          >
                            {tab === 'active' ? 'Săn ngay' : 'Xem trước'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default GuestFlashSalePage;
