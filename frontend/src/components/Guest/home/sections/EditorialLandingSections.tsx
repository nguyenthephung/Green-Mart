import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Leaf,
  Snowflake,
  Clock,
  ShieldCheck,
  Tag,
  RefreshCw,
  ShoppingBasket,
  Truck,
  BadgeCheck,
} from 'lucide-react';
import Tilt3DCard from '../../../ui/Tilt3DCard';

import vegHero from '../../../../assets/category-hero/vegetables.jpg';
import dryHero from '../../../../assets/category-hero/dryfood.jpg';
import fruitsHero from '../../../../assets/category-hero/fruits.jpg';
import meatHero from '../../../../assets/category-hero/meat.jpg';
import milkHero from '../../../../assets/category-hero/milk.jpg';
import snackHero from '../../../../assets/category-hero/snack.jpg';

const WHY_ITEMS = [
  {
    icon: Leaf,
    title: 'Thu hoạch mới mỗi sáng',
    desc: 'Rau củ hữu cơ lấy thẳng từ nhà vườn Đà Lạt, hạn chế qua nhiều khâu trung gian.',
  },
  {
    icon: Snowflake,
    title: 'Chuỗi lạnh 0–4°C',
    desc: 'Thịt sạch, cá hồi và hải sản luôn giữ ở nhiệt độ chuẩn từ kho đến tận căn bếp.',
  },
  {
    icon: Clock,
    title: 'Giao siêu tốc 2 Giờ',
    desc: 'Đặt nhanh trên điện thoại, chọn khung giờ nhận hàng linh hoạt trong ngày.',
  },
  {
    icon: ShieldCheck,
    title: 'Nguồn gốc minh bạch',
    desc: 'Kiểm định rõ ràng theo lô, ưu tiên nông trại đạt chuẩn VietGAP và hữu cơ.',
  },
  {
    icon: Tag,
    title: 'Giá bình ổn & Deal tốt',
    desc: 'Flash Sale khung giờ vàng mỗi ngày cùng hàng loạt mã ưu đãi thành viên.',
  },
  {
    icon: RefreshCw,
    title: 'Hoàn tiền 100% 7 ngày',
    desc: 'Bất kỳ sản phẩm nào chưa đạt độ tươi như kỳ vọng đều được đổi trả miễn phí.',
  },
];

const EditorialLandingSections: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      {/* 1. 3x2 Value Icon Grid ("Đi chợ kiểu mới — Tươi sạch & Minh bạch") */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display text-2xl sm:text-4xl font-black text-[#252721] dark:text-[#F7F4E8] tracking-tight">
            Đi chợ hiện đại — Tươi sạch & Minh bạch
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A5B50] dark:text-stone-300">
            Thay vì mất hàng giờ chen chúc hay lo ngại thực phẩm tồn kho lâu ngày, GreenMart mang cả
            nông trại sạch về gian bếp nhà bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
          {WHY_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full border-2 border-[#DC8458] bg-[#FCEEE6] dark:bg-[#2F241D] text-[#C86437] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={18} strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="text-sm sm:text-[15px] font-extrabold text-[#252721] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#5A5B50] dark:text-stone-400 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Staggered 5-Card Earthy Mosaic ("Bữa cơm nhà xứng đáng tốt hơn") */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pb-12">
        <h2 className="font-display text-2xl sm:text-4xl font-black text-center text-[#252721] dark:text-[#F7F4E8] mb-8 sm:mb-10">
          Bữa cơm nhà xứng đáng điều tốt hơn
        </h2>

        <div className="space-y-4">
          {/* Top Row: 3 cols + 3 cols + 6 cols */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <Tilt3DCard
              maxTilt={5}
              onClick={() => navigate('/category')}
              className="md:col-span-3 rounded-2xl bg-[#DC8458] p-4 flex flex-col justify-between min-h-[250px] cursor-pointer overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="h-40 rounded-xl overflow-hidden bg-white/15">
                <img src={vegHero} alt="Rau củ tươi" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <p className="mt-3 text-center text-xs sm:text-[13px] text-[#252721] leading-snug">
                <strong>Rau củ tươi sạch</strong> tuyển chọn mới mỗi sáng
              </p>
            </Tilt3DCard>

            <Tilt3DCard
              maxTilt={5}
              onClick={() => navigate('/category')}
              className="md:col-span-3 rounded-2xl bg-[#E4B65E] p-4 flex flex-col justify-between min-h-[250px] cursor-pointer overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="h-40 rounded-xl overflow-hidden bg-white/15">
                <img src={dryHero} alt="Đồ khô tự nhiên" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <p className="mt-3 text-center text-xs sm:text-[13px] text-[#252721] leading-snug">
                <strong>Đồ khô & Gia vị</strong> ít chế biến, chuẩn vị nhà
              </p>
            </Tilt3DCard>

            <Tilt3DCard
              maxTilt={5}
              onClick={() => navigate('/category')}
              className="md:col-span-6 rounded-2xl bg-[#A7BF5E] p-4 flex flex-col justify-between min-h-[250px] cursor-pointer overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="h-40 rounded-xl overflow-hidden bg-white/15">
                <img
                  src={fruitsHero}
                  alt="Trái cây nông trại"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-center text-xs sm:text-[13px] text-[#252721] leading-snug">
                <strong>Đồng hành nông trại Việt</strong> mang nông sản chuẩn sạch đến từng bữa ăn
              </p>
            </Tilt3DCard>
          </div>

          {/* Bottom Row: 6 cols + 6 cols */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <Tilt3DCard
              maxTilt={5}
              onClick={() => navigate('/category?featured=true')}
              className="md:col-span-6 rounded-2xl bg-[#F7E3AC] p-4 flex flex-col justify-between min-h-[240px] cursor-pointer overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="h-40 rounded-xl overflow-hidden bg-white/25">
                <img
                  src={meatHero}
                  alt="Thịt cá tươi sạch"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-center text-xs sm:text-[13px] text-[#252721] leading-snug">
                <strong>Thịt sạch & Hải sản</strong> bảo quản lạnh 0–4°C, đóng khay tiện lợi
              </p>
            </Tilt3DCard>

            <Tilt3DCard
              maxTilt={5}
              onClick={() => navigate('/category?sale=true')}
              className="md:col-span-6 rounded-2xl bg-[#F4C44E] p-4 flex flex-col justify-between min-h-[240px] cursor-pointer overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="h-40 rounded-xl overflow-hidden bg-white/25">
                <img
                  src={milkHero}
                  alt="Ưu đãi tiết kiệm"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-center text-xs sm:text-[13px] text-[#252721] leading-snug">
                <strong>Tiết kiệm thông minh:</strong> săn ưu đãi tuần, Flash Deal & combo giá hời
              </p>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* 3. Signature Olive-Green Curved Wave Band (#A7BF5E) */}
      <section className="relative w-full my-6">
        {/* Top Organic Wave */}
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 block -mb-px text-[#A7BF5E]"
        >
          <path
            fill="currentColor"
            d="M0,45 C320,5 620,65 980,25 C1180,3 1340,28 1440,42 L1440,70 L0,70 Z"
          />
        </svg>

        <div className="bg-[#A7BF5E] text-[#252721] py-10 sm:py-12 px-5 sm:px-8 lg:px-12">
          <div className="max-w-[1360px] mx-auto text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-black tracking-tight">
              Mua sắm linh hoạt — Tự do chọn món mỗi ngày
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-8 text-left">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#FDF9EE] border border-[#252721]/20 flex items-center justify-center shrink-0">
                  <ShoppingBasket size={17} />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold">Giỏ hàng theo ý bạn</h3>
                  <p className="text-xs text-[#252721]/85 mt-1 leading-relaxed">
                    Chọn đúng số lượng cần dùng, không ràng buộc gói định kỳ hay đơn tối thiểu phức
                    tạp.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#FDF9EE] border border-[#252721]/20 flex items-center justify-center shrink-0">
                  <Truck size={17} />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold">Giao tận bếp không chờ đợi</h3>
                  <p className="text-xs text-[#252721]/85 mt-1 leading-relaxed">
                    Nhận hàng nhanh trong 2 giờ, miễn phí vận chuyển với đơn từ 300.000₫.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#FDF9EE] border border-[#252721]/20 flex items-center justify-center shrink-0">
                  <BadgeCheck size={17} />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold">Cam kết hoàn tiền 100%</h3>
                  <p className="text-xs text-[#252721]/85 mt-1 leading-relaxed">
                    Nếu có bất kỳ sản phẩm nào không vừa ý, GreenMart hỗ trợ đổi trả hoàn tiền
                    ngay.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => navigate('/flash-sale')}
                className="btn-3d-white px-7 py-3 rounded-xl text-sm"
              >
                Xem Flash Deal hôm nay
              </button>
              <button
                onClick={() => navigate('/category')}
                className="btn-mustard px-7 py-3 rounded-xl text-sm"
              >
                Khám phá tất cả ngành hàng
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Organic Wave */}
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 block -mt-px text-[#A7BF5E]"
        >
          <path
            fill="currentColor"
            d="M0,22 C280,62 660,0 1020,42 C1220,62 1360,25 1440,14 L1440,0 L0,0 Z"
          />
        </svg>
      </section>

      {/* 4. Organic Sticker Showcase Banner (Screenshot 4 Bottom) */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-8 text-center">
        <h2 className="font-display text-2xl sm:text-4xl font-black text-[#252721] dark:text-[#F7F4E8]">
          Thực phẩm hữu cơ mang đến hương vị mới
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-[#5A5B50] dark:text-stone-300">
          Khám phá những quầy hàng nổi bật nhất trên kệ GreenMart hôm nay.{' '}
          <button
            onClick={() => navigate('/category')}
            className="font-bold text-[#1F5C3A] dark:text-[#A7BF5E] underline underline-offset-4 hover:opacity-80 cursor-pointer"
          >
            Xem toàn bộ sản phẩm tại đây.
          </button>
        </p>

        {/* 3 Playful Sticker Badge Cards matching Screenshot 4 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-9">
          <div
            onClick={() => navigate('/category?featured=true')}
            className="group cursor-pointer rounded-2xl bg-[#F6EED8] dark:bg-[#22251C] p-6 border border-[#E3D8BA] dark:border-white/10 hover:-translate-y-1 transition-transform flex flex-col items-center justify-center gap-4"
          >
            <div className="px-5 py-3 rounded-[28px] bg-[#DC9D5B] border-2 border-[#252721] text-[#252721] font-display font-black text-lg leading-tight shadow-[0_3px_0_#252721] group-hover:scale-105 transition-transform">
              Nông sản
              <br />
              tuyển chọn
            </div>
            <img
              src={fruitsHero}
              alt="Nông sản tuyển chọn"
              loading="lazy"
              decoding="async"
              className="w-28 h-28 rounded-2xl object-cover border-2 border-white shadow-md"
            />
            <span className="text-xs font-bold text-[#5A5B50] dark:text-stone-300">
              Trái cây & Rau củ tươi ngon nhất →
            </span>
          </div>

          <div
            onClick={() => navigate('/category')}
            className="group cursor-pointer rounded-2xl bg-[#F6EED8] dark:bg-[#22251C] p-6 border border-[#E3D8BA] dark:border-white/10 hover:-translate-y-1 transition-transform flex flex-col items-center justify-center gap-4"
          >
            <div className="w-28 h-28 rounded-full bg-[#F4C44E] border-2 border-[#252721] text-[#252721] font-display font-black text-base leading-tight flex items-center justify-center text-center shadow-[0_3px_0_#252721] group-hover:scale-105 transition-transform">
              Thịt sạch
              <br />
              & Bơ sữa
            </div>
            <img
              src={milkHero}
              alt="Thịt sạch và bơ sữa"
              loading="lazy"
              decoding="async"
              className="w-28 h-28 rounded-2xl object-cover border-2 border-white shadow-md"
            />
            <span className="text-xs font-bold text-[#5A5B50] dark:text-stone-300">
              Chuẩn bảo quản lạnh 0–4°C →
            </span>
          </div>

          <div
            onClick={() => navigate('/category?sale=true')}
            className="group cursor-pointer rounded-2xl bg-[#F6EED8] dark:bg-[#22251C] p-6 border border-[#E3D8BA] dark:border-white/10 hover:-translate-y-1 transition-transform flex flex-col items-center justify-center gap-4"
          >
            <div className="px-5 py-3 rounded-2xl bg-[#F7E5B7] border-2 border-[#C86437] text-[#B55428] font-display font-black text-lg leading-tight shadow-[0_3px_0_#C86437] group-hover:scale-105 transition-transform">
              Ưu đãi
              <br />
              giá hời
            </div>
            <img
              src={snackHero}
              alt="Ưu đãi giá hời"
              loading="lazy"
              decoding="async"
              className="w-28 h-28 rounded-2xl object-cover border-2 border-white shadow-md"
            />
            <span className="text-xs font-bold text-[#5A5B50] dark:text-stone-300">
              Săn khuyến mãi tiết kiệm đến 35% →
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EditorialLandingSections;
