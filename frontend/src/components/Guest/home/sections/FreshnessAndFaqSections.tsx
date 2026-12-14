import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import vegHero from '../../../../assets/category-hero/vegetables.jpg';
import meatHero from '../../../../assets/category-hero/meat.jpg';
import fruitsHero from '../../../../assets/category-hero/fruits.jpg';
import spiceHero from '../../../../assets/category-hero/spices.jpg';

const STORY_CARDS = [
  {
    title: 'Rau củ hữu cơ Đà Lạt',
    desc: 'Thu hoạch vào sáng sớm khi sương còn đọng, giữ nguyên độ giòn ngọt và vitamin tự nhiên khi giao tới tay bạn.',
    image: vegHero,
    bg: 'bg-[#EEDEA8]',
    link: '/category',
  },
  {
    title: 'Thịt sạch & Cá hồi chuẩn lạnh',
    desc: 'Đóng khay hút chân không hợp vệ sinh, kiểm soát nhiệt độ nghiêm ngặt xuyên suốt từ kho đến cửa nhà.',
    image: spiceHero,
    bg: 'bg-[#F4C44E]',
    link: '/category',
  },
  {
    title: 'Trái cây đầu mùa ngọt lành',
    desc: 'Tuyển chọn từ các vườn cây ăn trái đạt chuẩn VietGAP và trái cây nhập khẩu chính ngạch mỗi tuần.',
    image: fruitsHero,
    bg: 'bg-[#F1DFAD]',
    link: '/category?sale=true',
  },
];

const FAQ_ITEMS = [
  {
    q: 'GreenMart cam kết chất lượng thực phẩm tươi sống như thế nào?',
    a: 'Toàn bộ rau củ, thịt cá và trái cây tại GreenMart đều được nhập mới mỗi ngày từ các nông trại đạt chuẩn VietGAP, hữu cơ và nhà cung cấp uy tín. Đơn hàng luôn được bảo quản lạnh trong suốt quá trình giao.',
  },
  {
    q: 'Tôi có phải đăng ký gói định kỳ mới mua được hàng không?',
    a: 'Không cần! Tại GreenMart bạn hoàn toàn tự do mua lẻ bất kỳ sản phẩm nào theo nhu cầu bữa ăn hằng ngày, thậm chí có thể đặt nhanh với tư cách khách vãng lai mà không cần tạo tài khoản.',
  },
  {
    q: 'GreenMart giao hàng ở khu vực nào và mất bao lâu?',
    a: 'Hiện tại kho lạnh GreenMart giao siêu tốc trong vòng 2 giờ tại khu vực nội thành TP. Hồ Chí Minh. Đơn hàng từ 300.000₫ được miễn phí giao hàng hoàn toàn.',
  },
  {
    q: 'Nếu sản phẩm nhận về không tươi hoặc bị dập thì xử lý ra sao?',
    a: 'GreenMart áp dụng chính sách Đổi trả & Hoàn tiền 100% trong vòng 7 ngày nếu sản phẩm chưa đạt độ tươi ngon như cam kết. Bạn chỉ cần liên hệ hotline 1900 1234 hoặc gửi yêu cầu ngay trên trang đơn hàng.',
  },
  {
    q: 'GreenMart hỗ trợ những hình thức thanh toán nào?',
    a: 'Bạn có thể thanh toán tiền mặt khi nhận hàng (COD), chuyển khoản ngân hàng quét mã QR, ví MoMo hoặc thẻ quốc tế qua cổng thanh toán PayPal.',
  },
];

const FreshnessAndFaqSections: React.FC = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="w-full">
      {/* 1. Freshness Spotlight + 3 Story Cards (Screenshot 5) */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        {/* Top Highlight Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-12">
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 rounded-full bg-[#A7BF5E] p-5 flex items-center justify-center shadow-md">
              <img
                src={meatHero}
                alt="Kiểm định tươi ngon"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-full border-4 border-[#FDF9EE]"
              />
              <span className="absolute top-6 left-2 px-3 py-1 rounded-full bg-[#1F5C3A] text-white text-xs font-extrabold -rotate-6 shadow-sm">
                Tươi mới
              </span>
              <span className="absolute bottom-5 right-1 px-3.5 py-1 rounded-lg bg-[#DC6035] text-white text-xs font-black tracking-wide rotate-3 shadow-sm">
                VIETGAP
              </span>
            </div>
          </div>

          <div className="md:col-span-7 space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#252721] dark:text-[#F7F4E8]">
              Cách GreenMart giữ trọn độ tươi ngon
            </h2>
            <p className="text-sm sm:text-base text-[#4A4B42] dark:text-stone-300 leading-relaxed max-w-lg">
              Thay vì trưng bày nhiều ngày trên kệ siêu thị nhiệt độ thường, nông sản và thực phẩm
              tại GreenMart được phân loại tại kho lạnh ngay khi vừa thu hoạch và chuyển thẳng tới
              bếp nhà bạn chỉ trong 2 giờ.
            </p>
          </div>
        </div>

        {/* 3 Clean Editorial Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORY_CARDS.map((card, idx) => (
            <div
              key={idx}
              onClick={() => navigate(card.link)}
              className="group cursor-pointer flex flex-col"
            >
              <div
                className={`${card.bg} rounded-2xl p-4 h-52 overflow-hidden flex items-center justify-center border border-[#252721]/10 group-hover:-translate-y-1 transition-transform`}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="mt-4 font-display text-base font-extrabold text-[#252721] dark:text-white group-hover:text-[#1F5C3A] dark:group-hover:text-[#F4C44E]">
                {card.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-[13px] text-[#5A5B50] dark:text-stone-400 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Clean Editorial FAQ Accordion (Screenshot 6 Top) */}
      <section className="max-w-[780px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <h2 className="font-display text-2xl sm:text-3xl font-black text-center text-[#252721] dark:text-[#F7F4E8] mb-8">
          Câu hỏi thường gặp
        </h2>

        <div className="border-t border-[#DED6BE] dark:border-white/12">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="border-b border-[#DED6BE] dark:border-white/12">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-extrabold text-[#252721] dark:text-white group-hover:text-[#1F5C3A] dark:group-hover:text-[#F4C44E] transition-colors">
                    {item.q}
                  </span>
                  <span className="text-[#252721] dark:text-stone-300 shrink-0">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-5 pr-8 text-xs sm:text-sm text-[#5A5B50] dark:text-stone-300 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default FreshnessAndFaqSections;
