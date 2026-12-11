import { useState, useEffect, useRef, memo } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  ShoppingBag,
  Search,
  User,
  Bell,
  LogOut,
  Heart,
  Menu,
  X,
  ChevronDown,
  MapPin,
  Gift,
  Settings,
  Zap,
  LayoutDashboard,
  Package,
} from 'lucide-react';
import { useCartStore } from '../../stores/useCartStore';
import { CartIconWrapper } from '../../hooks/useAddToCartAnimation';
import { useUserStore } from '../../stores/useUserStore';
import { useWishlistStore } from '../../stores/useWishlistStore';
import { useNotificationStore } from '../../stores/useNotificationStore';
import { useCategoryStore } from '../../stores/useCategoryStore';
import { useResponsive } from '../../hooks/useResponsive';
import NotificationDropdownContent from './Notification/NotificationDropdownContent';
import ThemeToggle from '../ui/ThemeToggle';
import LuckyWheelMobile from './Account/LuckyWheelMobile';

const POPULAR_SEARCHES = ['Thịt bò', 'Ba rọi', 'Rau hữu cơ', 'Trái cây', 'Trứng gà', 'Sữa tươi'];

const Header: React.FC = memo(() => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [openNavMenu, setOpenNavMenu] = useState<'categories' | 'deals' | 'about' | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMobileCategoryMenu, setShowMobileCategoryMenu] = useState(false);
  const [showLuckyWheel, setShowLuckyWheel] = useState(false);

  const userMenuRef = useRef<HTMLDivElement>(null);
  const searchWrapRef = useRef<HTMLFormElement>(null);
  const navWrapRef = useRef<HTMLDivElement>(null);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { isMobile } = useResponsive();
  const { categories } = useCategoryStore();

  const cartCount = useCartStore(state => state.totalItems);
  const fetchCart = useCartStore(state => state.fetchCart);
  const user = useUserStore(state => state.user);
  const logout = useUserStore(state => state.logout);
  const { unreadCount, fetchUnreadCount } = useNotificationStore();
  const wishlistCount = useWishlistStore(state => state.items.length);

  const activeCategories = categories.filter(c => c.status === 'active');

  useEffect(() => {
    fetchCart(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchUnreadCount();
      const interval = setInterval(fetchUnreadCount, 30000);
      return () => clearInterval(interval);
    }
  }, [user, fetchUnreadCount]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
      if (searchWrapRef.current && !searchWrapRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
      if (navWrapRef.current && !navWrapRef.current.contains(event.target as Node)) {
        setOpenNavMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setShowMobileMenu(false);
    setSearchFocused(false);
    setOpenNavMenu(null);
  }, [location.pathname]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchTerm.trim() !== '') {
      setSearchFocused(false);
      navigate(`/search?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  const handleQuickKeyword = (kw: string) => {
    setSearchTerm(kw);
    setSearchFocused(false);
    navigate(`/search?search=${encodeURIComponent(kw)}`);
  };

  const handleDropdownEnter = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setShowDropdown(true);
  };

  const handleDropdownLeave = () => {
    dropdownTimerRef.current = setTimeout(() => setShowDropdown(false), 150);
  };

  const handleLogout = async () => {
    await logout();
    setShowUserMenu(false);
    navigate('/home');
  };

  return (
    <header className="sticky top-0 left-0 w-full z-50 bg-[#FAF3DF]/96 dark:bg-[#1D2018]/96 backdrop-blur-md border-b border-[#E3D9BD] dark:border-white/10">
      {/* Full-width edge-to-edge header bar matching Misfits Market */}
      <div className="w-full px-4 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-4 h-[68px]">
          {/* Left: Mobile menu + Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            {isMobile && (
              <button
                className="w-9 h-9 rounded-lg border border-[#252721]/20 dark:border-white/20 bg-white/70 dark:bg-white/10 flex items-center justify-center cursor-pointer"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                aria-label="Mở menu"
              >
                {showMobileMenu ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}

            <Link
              to="/home"
              className="font-brand font-black text-2xl sm:text-[27px] tracking-tight text-[#252721] dark:text-[#F7F4E8] hover:opacity-85 transition-opacity select-none"
            >
              GreenMart
            </Link>
          </div>

          {/* Center: Clean Search Bar */}
          {!isMobile && (
            <form ref={searchWrapRef} onSubmit={handleSearch} className="flex-1 max-w-lg mx-4 relative">
              <div
                className={`relative flex items-center rounded-xl bg-[#FDF9EE] dark:bg-[#262A20] border transition-all ${
                  searchFocused
                    ? 'border-[#252721] dark:border-[#F4C44E] ring-2 ring-[#F4C44E]/40'
                    : 'border-[#D9D0B4] dark:border-white/15 hover:border-[#252721]/40'
                }`}
              >
                <Search className="ml-3.5 h-4 w-4 text-[#6D6E62] shrink-0" />
                <input
                  className="w-full pl-2.5 pr-16 py-2 bg-transparent text-sm text-[#252721] dark:text-white placeholder-[#78786A] focus:outline-none font-medium"
                  placeholder="Tìm rau củ, thịt sạch, trái cây..."
                  value={searchTerm}
                  onFocus={() => setSearchFocused(true)}
                  onChange={e => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="p-1 text-[#6D6E62] hover:text-[#252721] cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
                <button
                  type="submit"
                  className="mr-1 px-3.5 py-1 rounded-lg bg-[#252721] hover:bg-[#3A3C33] text-[#FDF9EE] text-xs font-bold transition-colors cursor-pointer shrink-0"
                >
                  Tìm
                </button>
              </div>

              {searchFocused && (
                <div className="absolute left-0 right-0 top-full mt-2 card-3d p-4 z-50 bg-white dark:bg-[#22251C]">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#6D6E62] mb-2.5">
                    Tìm kiếm phổ biến
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_SEARCHES.map(kw => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => handleQuickKeyword(kw)}
                        className="px-3 py-1 rounded-lg text-xs font-bold bg-[#FAF3DF] dark:bg-white/10 text-[#252721] dark:text-stone-200 hover:bg-[#F4C44E] hover:text-[#252721] transition-colors cursor-pointer"
                      >
                        {kw}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </form>
          )}

          {/* Right: Editorial Dropdowns + Sign In + Golden Mustard CTA */}
          {!isMobile && (
            <div ref={navWrapRef} className="flex items-center gap-5 shrink-0">
              <div className="hidden lg:flex items-center gap-5 text-[13px] font-bold text-[#252721] dark:text-[#F7F4E8]">
                {/* Categories Mega Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenNavMenu(openNavMenu === 'categories' ? null : 'categories')
                    }
                    className="inline-flex items-center gap-1 hover:text-[#1F5C3A] dark:hover:text-[#F4C44E] cursor-pointer whitespace-nowrap"
                  >
                    <span>Ngành hàng</span>
                    <ChevronDown size={14} />
                  </button>

                  {openNavMenu === 'categories' && (
                    <div className="absolute right-0 top-full mt-3 w-[540px] card-3d p-4 bg-white dark:bg-[#22251C] z-50 border border-[#252721]/15">
                      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#EAE3CE] dark:border-white/10">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#6D6E62]">
                          Danh mục sản phẩm
                        </span>
                        <button
                          onClick={() => {
                            navigate('/category');
                            setOpenNavMenu(null);
                          }}
                          className="text-xs font-extrabold text-[#1F5C3A] dark:text-[#F4C44E] underline cursor-pointer"
                        >
                          Xem tất cả →
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                        {activeCategories.map(cat => (
                          <div
                            key={cat.id}
                            className="p-2.5 rounded-xl bg-[#FAF3DF]/60 dark:bg-white/5 space-y-1.5"
                          >
                            <button
                              onClick={() => {
                                navigate(`/category/${encodeURIComponent(cat.name)}`);
                                setOpenNavMenu(null);
                              }}
                              className="text-xs font-extrabold text-[#252721] dark:text-white hover:text-[#1F5C3A] text-left block w-full cursor-pointer"
                            >
                              {cat.name}
                            </button>
                            {cat.subs && cat.subs.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {cat.subs.slice(0, 4).map((sub, i) => (
                                  <button
                                    key={i}
                                    onClick={() => {
                                      navigate(`/category/${encodeURIComponent(sub)}`);
                                      setOpenNavMenu(null);
                                    }}
                                    className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white dark:bg-white/10 text-[#5A5B50] dark:text-stone-300 hover:bg-[#F4C44E] hover:text-[#252721] cursor-pointer"
                                  >
                                    {sub}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Deals Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenNavMenu(openNavMenu === 'deals' ? null : 'deals')}
                    className="inline-flex items-center gap-1 hover:text-[#1F5C3A] dark:hover:text-[#F4C44E] cursor-pointer whitespace-nowrap"
                  >
                    <span>Thực phẩm & Ưu đãi</span>
                    <ChevronDown size={14} />
                  </button>
                  {openNavMenu === 'deals' && (
                    <div className="absolute right-0 top-full mt-3 w-56 card-3d p-2 bg-white dark:bg-[#22251C] z-50">
                      <button
                        onClick={() => {
                          navigate('/flash-sale');
                          setOpenNavMenu(null);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold text-[#B55428] hover:bg-[#FAF3DF] dark:hover:bg-white/10 cursor-pointer"
                      >
                        Flash Deal giờ vàng
                      </button>
                      <button
                        onClick={() => {
                          navigate('/category?sale=true');
                          setOpenNavMenu(null);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold hover:bg-[#FAF3DF] dark:hover:bg-white/10 cursor-pointer"
                      >
                        Đang giảm giá
                      </button>
                      <button
                        onClick={() => {
                          navigate('/category?featured=true');
                          setOpenNavMenu(null);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold hover:bg-[#FAF3DF] dark:hover:bg-white/10 cursor-pointer"
                      >
                        Sản phẩm tuyển chọn
                      </button>
                    </div>
                  )}
                </div>

                {/* About Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenNavMenu(openNavMenu === 'about' ? null : 'about')}
                    className="inline-flex items-center gap-1 hover:text-[#1F5C3A] dark:hover:text-[#F4C44E] cursor-pointer whitespace-nowrap"
                  >
                    <span>Về chúng tôi</span>
                    <ChevronDown size={14} />
                  </button>
                  {openNavMenu === 'about' && (
                    <div className="absolute right-0 top-full mt-3 w-52 card-3d p-2 bg-white dark:bg-[#22251C] z-50">
                      <button
                        onClick={() => {
                          navigate('/about');
                          setOpenNavMenu(null);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold hover:bg-[#FAF3DF] dark:hover:bg-white/10 cursor-pointer"
                      >
                        Câu chuyện GreenMart
                      </button>
                      <button
                        onClick={() => {
                          navigate('/policy/shipping');
                          setOpenNavMenu(null);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold hover:bg-[#FAF3DF] dark:hover:bg-white/10 cursor-pointer"
                      >
                        Giao hàng siêu tốc 2H
                      </button>
                      <button
                        onClick={() => {
                          navigate('/policy/return');
                          setOpenNavMenu(null);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold hover:bg-[#FAF3DF] dark:hover:bg-white/10 cursor-pointer"
                      >
                        Đổi trả & Hoàn tiền 100%
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Utility Icons */}
              <div className="flex items-center gap-1">
                <ThemeToggle size="sm" />

                <button
                  onClick={() => navigate('/wishlist')}
                  className="relative w-9 h-9 rounded-lg hover:bg-[#EFE6CB] dark:hover:bg-white/10 flex items-center justify-center text-[#252721] dark:text-stone-200 transition-colors cursor-pointer"
                  title="Yêu thích"
                >
                  <Heart size={17} />
                  {user && wishlistCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-[#DC8458] text-white text-[10px] font-extrabold rounded-full min-w-[16px] h-[16px] px-1 flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </button>

                <div
                  className="relative"
                  onMouseEnter={handleDropdownEnter}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    type="button"
                    aria-label="Thông báo"
                    className="relative w-9 h-9 rounded-lg hover:bg-[#EFE6CB] dark:hover:bg-white/10 flex items-center justify-center text-[#252721] dark:text-stone-200 transition-colors cursor-pointer"
                  >
                    <Bell size={17} />
                    {unreadCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 bg-[#DC8458] text-white text-[10px] font-extrabold rounded-full min-w-[16px] h-[16px] px-1 flex items-center justify-center">
                        {unreadCount > 99 ? '99+' : unreadCount}
                      </span>
                    )}
                  </button>
                  {showDropdown && (
                    <div
                      onMouseEnter={handleDropdownEnter}
                      onMouseLeave={handleDropdownLeave}
                      className="absolute top-full right-0 pt-2 z-[100] min-w-[360px]"
                    >
                      <div className="card-3d overflow-hidden bg-white dark:bg-[#22251C]">
                        <NotificationDropdownContent onClose={() => setShowDropdown(false)} />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Sign In / Profile */}
              {user ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#252721] dark:text-[#F7F4E8] hover:text-[#1F5C3A] cursor-pointer py-1.5 px-2 rounded-lg hover:bg-[#EFE6CB] dark:hover:bg-white/10"
                  >
                    <User size={16} />
                    <span className="max-w-[90px] truncate">{user.name}</span>
                    <ChevronDown size={13} />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2.5 w-60 card-3d p-2 z-50 bg-white dark:bg-[#22251C]">
                      <div className="px-3 py-2.5 border-b border-[#EAE3CE] dark:border-white/10">
                        <p className="font-bold text-sm text-[#252721] dark:text-white truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-[#6D6E62] truncate">{user.email}</p>
                      </div>

                      <div className="py-1 space-y-0.5">
                        {user.role === 'admin' && (
                          <button
                            onClick={() => {
                              navigate('/admin/dashboard');
                              setShowUserMenu(false);
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-[#1F5C3A] bg-[#EEF5E0] hover:bg-[#E1ECCA] cursor-pointer"
                          >
                            <LayoutDashboard size={14} />
                            <span>Bảng điều khiển Admin</span>
                          </button>
                        )}
                        <button
                          onClick={() => {
                            navigate('/accountdetail');
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-[#FAF3DF] dark:hover:bg-white/10 cursor-pointer"
                        >
                          <User size={14} />
                          <span>Tài khoản của tôi</span>
                        </button>
                        <button
                          onClick={() => {
                            navigate('/myorder');
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-[#FAF3DF] dark:hover:bg-white/10 cursor-pointer"
                        >
                          <Package size={14} />
                          <span>Đơn hàng của tôi</span>
                        </button>
                        <button
                          onClick={() => {
                            navigate('/myvoucher');
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-[#FAF3DF] dark:hover:bg-white/10 cursor-pointer"
                        >
                          <Gift size={14} />
                          <span>Kho Voucher</span>
                        </button>
                        <button
                          onClick={() => {
                            navigate('/myaddress');
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-[#FAF3DF] dark:hover:bg-white/10 cursor-pointer"
                        >
                          <MapPin size={14} />
                          <span>Địa chỉ giao hàng</span>
                        </button>
                      </div>

                      <div className="border-t border-[#EAE3CE] dark:border-white/10 pt-1">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-[#B55428] hover:bg-[#FCE8DF] cursor-pointer"
                        >
                          <LogOut size={14} />
                          <span>Đăng xuất</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#252721] dark:text-[#F7F4E8] hover:text-[#1F5C3A] dark:hover:text-[#F4C44E] cursor-pointer whitespace-nowrap"
                >
                  <User size={16} />
                  <span>Đăng nhập</span>
                </button>
              )}

              {/* Golden Mustard Primary CTA */}
              <CartIconWrapper>
                <button
                  onClick={() => navigate('/mycart')}
                  className="btn-mustard px-5 py-2.5 rounded-lg text-[13px] whitespace-nowrap"
                >
                  <span id="cart-fly-icon" className="relative inline-flex items-center">
                    <ShoppingBag size={16} strokeWidth={2.2} />
                  </span>
                  <span>Giỏ hàng ({cartCount})</span>
                </button>
              </CartIconWrapper>
            </div>
          )}

          {/* Mobile Actions */}
          {isMobile && (
            <div className="flex items-center gap-2 shrink-0">
              <CartIconWrapper>
                <button
                  onClick={() => navigate('/mycart')}
                  className="btn-mustard px-3 py-1.5 rounded-lg text-xs"
                >
                  <span id="cart-fly-icon" className="relative inline-flex items-center">
                    <ShoppingBag size={15} />
                  </span>
                  <span className="font-extrabold">{cartCount}</span>
                </button>
              </CartIconWrapper>

              <button
                onClick={() => (user ? navigate('/accountdetail') : navigate('/login'))}
                className="w-9 h-9 rounded-lg border border-[#252721]/20 bg-white/80 dark:bg-white/10 flex items-center justify-center"
                title={user ? user.name : 'Đăng nhập'}
              >
                <User size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Search Bar */}
        {isMobile && (
          <div className="pb-3">
            <form onSubmit={handleSearch} className="relative flex items-center">
              <Search className="absolute left-3.5 h-4 w-4 text-[#6D6E62] pointer-events-none" />
              <input
                className="w-full pl-10 pr-16 py-2 rounded-xl bg-[#FDF9EE] dark:bg-white/10 border border-[#D9D0B4] dark:border-white/15 text-sm text-[#252721] dark:text-white placeholder-[#78786A] focus:outline-none focus:border-[#252721]"
                placeholder="Tìm thực phẩm tươi ngon..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
              <button
                type="submit"
                className="absolute right-1.5 px-3 py-1 rounded-lg bg-[#252721] text-[#FDF9EE] text-xs font-bold"
              >
                Tìm
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Drawer Menu */}
      {isMobile && showMobileMenu && (
        <div className="border-t border-[#E3D9BD] dark:border-white/10 bg-[#FDF9EE] dark:bg-[#1D2018] px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF3DF] dark:bg-white/6">
            <span className="text-sm font-bold">Giao diện Sáng / Tối</span>
            <ThemeToggle size="sm" />
          </div>

          <div className="rounded-xl border border-[#DFD7C1] dark:border-white/10 overflow-hidden">
            <button
              onClick={() => setShowMobileCategoryMenu(!showMobileCategoryMenu)}
              className="w-full flex items-center justify-between p-3.5 text-sm font-bold bg-[#FAF3DF] dark:bg-white/5"
            >
              <span>Danh mục ngành hàng</span>
              <ChevronDown
                size={16}
                className={`transition-transform ${showMobileCategoryMenu ? 'rotate-180' : ''}`}
              />
            </button>

            {showMobileCategoryMenu && (
              <div className="p-2 space-y-1 bg-white dark:bg-[#22251C]">
                {activeCategories.map(cat => (
                  <div key={cat.id} className="space-y-1">
                    <button
                      onClick={() => {
                        navigate(`/category/${encodeURIComponent(cat.name)}`);
                        setShowMobileMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm font-bold hover:bg-[#FAF3DF]"
                    >
                      {cat.name}
                    </button>
                    {cat.subs && cat.subs.length > 0 && (
                      <div className="pl-4 flex flex-wrap gap-1.5 pb-1.5">
                        {cat.subs.map((sub, i) => (
                          <button
                            key={i}
                            onClick={() => {
                              navigate(`/category/${encodeURIComponent(sub)}`);
                              setShowMobileMenu(false);
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs bg-[#FAF3DF] text-[#4A4B42]"
                          >
                            {sub}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => navigate('/flash-sale')}
              className="flex items-center gap-2 p-3 rounded-xl bg-[#FCE8DF] text-[#B55428] font-bold text-xs"
            >
              <Zap size={16} />
              <span>Flash Deal</span>
            </button>
            <button
              onClick={() => navigate('/wishlist')}
              className="flex items-center gap-2 p-3 rounded-xl bg-[#FAF3DF] text-[#252721] font-bold text-xs"
            >
              <Heart size={16} />
              <span>Yêu thích ({wishlistCount})</span>
            </button>
            <button
              onClick={() => {
                if (user) {
                  setShowLuckyWheel(true);
                  setShowMobileMenu(false);
                } else {
                  navigate('/login');
                }
              }}
              className="flex items-center gap-2 p-3 rounded-xl bg-[#EEF5E0] text-[#1F5C3A] font-bold text-xs"
            >
              <Gift size={16} />
              <span>Vòng quay voucher</span>
            </button>
            {user && (
              <button
                onClick={() => navigate('/myorder')}
                className="flex items-center gap-2 p-3 rounded-xl bg-[#FAF3DF] text-[#252721] font-bold text-xs"
              >
                <Package size={16} />
                <span>Đơn hàng</span>
              </button>
            )}
          </div>

          {user ? (
            <div className="pt-2 border-t border-[#DFD7C1] flex items-center justify-between">
              <button
                onClick={() => navigate('/notification-settings')}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#5A5B50]"
              >
                <Settings size={15} />
                <span>Cài đặt</span>
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B55428]"
              >
                <LogOut size={15} />
                <span>Đăng xuất</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="btn-mustard w-full py-3 rounded-xl text-sm"
            >
              Đăng nhập / Đăng ký
            </button>
          )}
        </div>
      )}

      {isMobile && (
        <LuckyWheelMobile
          userId={user?.id || ''}
          isOpen={showLuckyWheel}
          onClose={() => setShowLuckyWheel(false)}
        />
      )}
    </header>
  );
});

Header.displayName = 'Header';

export default Header;
