import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FDF9EE] dark:bg-[#171913] text-[#252721] dark:text-[#F7F4E8] border-t border-[#DFD7C1] dark:border-white/10 mt-16">
      <div className="w-full px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        {/* Top Editorial Grid: Wordmark Left + 3 Clean Columns Right (Misfits Market style) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14">
          <div className="md:col-span-5 space-y-4">
            <Link to="/home" className="font-brand font-black text-3xl tracking-tight inline-block">
              GreenMart
            </Link>
            <p className="text-xs sm:text-sm text-[#5A5B50] dark:text-stone-400 max-w-xs leading-relaxed">
              Siêu thị thực phẩm tươi sống & hữu cơ chuẩn nông trại. Giao nhanh 2 giờ tại TP. Hồ
              Chí Minh, hoàn tiền 100% nếu sản phẩm chưa làm bạn hài lòng.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-[13px] font-bold">
            <ul className="space-y-3">
              <li>
                <Link to="/register" className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]">
                  Đăng ký thành viên
                </Link>
              </li>
              <li>
                <Link to="/category" className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]">
                  Tất cả ngành hàng
                </Link>
              </li>
              <li>
                <Link to="/flash-sale" className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]">
                  Flash Deal giờ vàng
                </Link>
              </li>
              <li>
                <Link
                  to="/category?sale=true"
                  className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]"
                >
                  Kệ hàng giảm giá
                </Link>
              </li>
              <li>
                <Link to="/mycart" className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]">
                  Giỏ hàng của bạn
                </Link>
              </li>
            </ul>

            <ul className="space-y-3">
              <li>
                <Link to="/about" className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]">
                  Về GreenMart
                </Link>
              </li>
              <li>
                <Link
                  to="/policy/shipping"
                  className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]"
                >
                  Chính sách giao hàng 2H
                </Link>
              </li>
              <li>
                <Link
                  to="/policy/return"
                  className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]"
                >
                  Đổi trả 7 ngày
                </Link>
              </li>
              <li>
                <Link to="/myvoucher" className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]">
                  Kho Voucher
                </Link>
              </li>
              <li>
                <a
                  href="tel:19001234"
                  className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]"
                >
                  Hotline: 1900 1234
                </a>
              </li>
            </ul>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/category?featured=true"
                  className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]"
                >
                  Sản phẩm nổi bật
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]">
                  Danh sách yêu thích
                </Link>
              </li>
              <li>
                <Link to="/myorder" className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]">
                  Theo dõi đơn hàng
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@greenmart.vn"
                  className="hover:text-[#1F5C3A] dark:hover:text-[#F4C44E]"
                >
                  support@greenmart.vn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Colorful Social Icons Left + Copyright & Policy Links Right */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4">
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-[#1F5C3A] hover:scale-110 transition-transform"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="text-[#E6B238] hover:scale-110 transition-transform"
            >
              <FaFacebook size={20} />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="text-[#A7BF5E] hover:scale-110 transition-transform"
            >
              <FaTiktok size={18} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="text-[#DC6035] hover:scale-110 transition-transform"
            >
              <FaYoutube size={21} />
            </a>
          </div>

          <div className="text-[11px] text-[#5A5B50] dark:text-stone-400 sm:text-right space-y-1">
            <div>Copyright © {new Date().getFullYear()} GreenMart. All rights reserved.</div>
            <div className="flex flex-wrap gap-3 sm:justify-end underline underline-offset-2">
              <Link to="/policy/terms">Điều khoản sử dụng</Link>
              <span>|</span>
              <Link to="/policy/privacy">Chính sách bảo mật</Link>
              <span>|</span>
              <Link to="/policy/return">Bảo đảm hoàn tiền</Link>
              <span>|</span>
              <Link to="/about">Liên hệ</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
