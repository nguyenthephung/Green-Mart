import { Link, useNavigate } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
  Leaf,
  Truck,
  Clock,
} from 'lucide-react';
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <footer className="mt-20 bg-[#0B241B] text-stone-200 border-t border-emerald-400/15">
      {/* Top 3D Callout Bar */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 -translate-y-7">
        <div className="rounded-3xl bg-gradient-to-r from-[#134B38] via-[#0F3D2E] to-[#16533F] p-6 sm:p-8 border border-emerald-300/20 shadow-[0_8px_0_#071A13,0_24px_48px_-12px_rgba(0,0,0,0.45)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-300">
              <Leaf size={14} />
              <span>Đặc quyền thành viên GreenMart</span>
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Nhận ưu đãi nông sản tươi mỗi tuần & voucher Freeship
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <button
              onClick={() => navigate('/category')}
              className="btn-3d-green px-6 py-3.5 rounded-2xl text-sm"
            >
              <span>Mua sắm ngay</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              onClick={() => navigate('/flash-sale')}
              className="btn-3d-white px-5 py-3.5 rounded-2xl text-sm"
            >
              <span>Xem Flash Deal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl p-0.5 bg-gradient-to-b from-emerald-400 to-emerald-800 shadow-[0_3px_0_#061811]">
                <img
                  src="/logo.jpg"
                  alt="GreenMart Logo"
                  className="w-full h-full object-cover rounded-[14px]"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl font-extrabold text-white leading-none">
                  Green<span className="text-emerald-400">Mart</span>
                </h3>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-300/80 mt-1">
                  Fresh & Organic Market
                </p>
              </div>
            </div>

            <p className="text-sm text-stone-300/85 leading-relaxed max-w-sm">
              Hệ thống siêu thị thực phẩm tươi sống & hữu cơ chuẩn chuỗi lạnh. Tuyển chọn trực tiếp
              từ nông trại đạt chuẩn VietGAP, GlobalGAP và giao tận cửa trong 2 giờ.
            </p>

            <div className="space-y-2.5 text-sm">
              <a
                href="tel:19001234"
                className="flex items-center gap-3 text-stone-300 hover:text-emerald-300 transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-white/8 flex items-center justify-center text-emerald-400">
                  <Phone size={15} />
                </span>
                <span>Hotline đặt hàng: 1900 1234 (7:00 – 21:30)</span>
              </a>
              <a
                href="mailto:support@greenmart.vn"
                className="flex items-center gap-3 text-stone-300 hover:text-emerald-300 transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-white/8 flex items-center justify-center text-emerald-400">
                  <Mail size={15} />
                </span>
                <span>support@greenmart.vn</span>
              </a>
              <div className="flex items-center gap-3 text-stone-300">
                <span className="w-8 h-8 rounded-xl bg-white/8 flex items-center justify-center text-emerald-400 shrink-0">
                  <MapPin size={15} />
                </span>
                <span>Quận 5 & Quận 1, TP. Hồ Chí Minh</span>
              </div>
            </div>
          </div>

          {/* Categories Quick Jump */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.15em] text-emerald-300">
              Ngành hàng nổi bật
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-300/90">
              <li>
                <Link to="/category" className="hover:text-white transition-colors">
                  Tất cả sản phẩm tươi mới
                </Link>
              </li>
              <li>
                <Link to="/flash-sale" className="hover:text-white transition-colors">
                  Khung giờ vàng Flash Sale
                </Link>
              </li>
              <li>
                <Link to="/category?sale=true" className="hover:text-white transition-colors">
                  Sản phẩm đang giảm giá
                </Link>
              </li>
              <li>
                <Link to="/category?featured=true" className="hover:text-white transition-colors">
                  Đặc sản & hàng tuyển chọn
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Policies */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.15em] text-emerald-300">
              Chăm sóc khách hàng
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-300/90">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Giới thiệu về GreenMart
                </Link>
              </li>
              <li>
                <Link to="/policy/shipping" className="hover:text-white transition-colors">
                  Chính sách giao hàng 2H
                </Link>
              </li>
              <li>
                <Link to="/policy/return" className="hover:text-white transition-colors">
                  Chính sách đổi trả & hoàn tiền 100%
                </Link>
              </li>
              <li>
                <Link to="/policy/privacy" className="hover:text-white transition-colors">
                  Bảo mật thông tin khách hàng
                </Link>
              </li>
              <li>
                <Link to="/policy/terms" className="hover:text-white transition-colors">
                  Điều khoản mua sắm
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Commitments */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.15em] text-emerald-300">
              Tiêu chuẩn
            </h4>
            <div className="space-y-2.5 text-xs text-stone-300">
              <div className="p-3 rounded-2xl bg-white/6 border border-white/10 flex items-center gap-2.5">
                <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
                <span>Chứng nhận VietGAP & Hữu cơ</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/6 border border-white/10 flex items-center gap-2.5">
                <Truck size={16} className="text-emerald-400 shrink-0" />
                <span>Xe lạnh chuyên dụng 0–4°C</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/6 border border-white/10 flex items-center gap-2.5">
                <Clock size={16} className="text-emerald-400 shrink-0" />
                <span>Phục vụ 7 ngày / tuần</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-white/8 hover:bg-emerald-500 text-white flex items-center justify-center transition-colors"
              >
                <FaFacebook size={16} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-white/8 hover:bg-emerald-500 text-white flex items-center justify-center transition-colors"
              >
                <FaInstagram size={16} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-xl bg-white/8 hover:bg-emerald-500 text-white flex items-center justify-center transition-colors"
              >
                <FaYoutube size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} GreenMart Fresh & Organic. Bảo lưu mọi quyền.</p>
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-md bg-white/8 text-stone-300 font-semibold">
              COD Tiền mặt
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white/8 text-stone-300 font-semibold">
              MoMo
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white/8 text-stone-300 font-semibold">
              PayPal / Visa
            </span>
            <span className="px-2.5 py-1 rounded-md bg-white/8 text-stone-300 font-semibold">
              Chuyển khoản QR
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
