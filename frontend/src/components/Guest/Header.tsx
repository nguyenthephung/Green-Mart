import { useState, useEffect, useRef, memo, useMemo } from 'react';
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
  Clock,
  ShieldCheck,
  Truck,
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
import CategoryBar from './CategoryBar';
import LuckyWheelMobile from './Account/LuckyWheelMobile';

const POPULAR_SEARCHES = ['Thịt bò', 'Ba rọi', 'Rau hữu cơ', 'Trái cây', 'Trứng gà', 'Sữa tươi'];

const Header: React.FC = memo(() => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMobileCategoryMenu, setShowMobileCategoryMenu] = useState(false);
  const [showLuckyWheel, setShowLuckyWheel] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const searchWrapRef = useRef<HTMLFormElement>(null);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { isMobile } = useResponsive();
  const { categories } = useCategoryStore();

  const cartItems = useCartStore(state => state.items);
  const cartCount = useCartStore(state => state.totalItems);
  const fetchCart = useCartStore(state => state.fetchCart);

  const user = useUserStore(state => state.user);
  const addresses = useUserStore(state => state.addresses);
  const logout = useUserStore(state => state.logout);

  const { unreadCount, fetchUnreadCount } = useNotificationStore();
  const wishlistCount = useWishlistStore(state => state.items.length);

  const cartSubtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
  }, [cartItems]);

  const activeAddressLabel = useMemo(() => {
    if (addresses && addresses.length > 0) {
      const selected = (addresses as any[]).find(a => a.isSelected) || addresses[0];
      if ((selected as any)?.district) return (selected as any).district;
    }
    return 'TP. Hồ Chí Minh';
  }, [addresses]);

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
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setShowMobileMenu(false);
    setSearchFocused(false);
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
    <header className="sticky top-0 left-0 w-full z-50 bg-white/92 dark:bg-[#111715]/92 backdrop-blur-xl border-b border-stone-200/80 dark:border-white/10 shadow-[0_4px_24px_-12px_rgba(15,41,30,0.1)]">
      {/* Top Retail Promise Strip */}
      <div className="bg-[#0F3D2E] text-emerald-50/95 text-[12px] border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between">
          <div className="flex items-center gap-5 overflow-hidden">
            <span className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap">
              <Truck size={13} className="text-emerald-400 shrink-0" />
              <span>Freeship đơn từ 300.000₫</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 font-medium whitespace-nowrap text-emerald-100/80">
              <Clock size={13} className="text-emerald-400 shrink-0" />
              <span>Giao siêu tốc 2H nội thành</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 font-medium whitespace-nowrap text-emerald-100/80">
              <ShieldCheck size={13} className="text-emerald-400 shrink-0" />
              <span>Cam kết 100% tươi sạch chuẩn VietGAP</span>
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-[12px] font-medium text-emerald-100/85">
            <Link to="/flash-sale" className="hover:text-white transition-colors">
              Săn Flash Deal
            </Link>
            <span className="opacity-30">•</span>
            <Link to="/about" className="hover:text-white transition-colors">
              Về GreenMart
            </Link>
            <span className="opacity-30">•</span>
            <Link to="/policy/return" className="hover:text-white transition-colors">
              Đổi trả 7 ngày
            </Link>
          </div>
        </div>
      </div>

      {/* Main Retail Navigation Bar */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 sm:gap-5 h-[68px]">
          {/* Mobile menu toggle + Brand Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            {isMobile && (
              <button
                className="btn-3d-white w-10 h-10 rounded-xl"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                aria-label="Mở menu"
              >
                {showMobileMenu ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}

            {/* Sculpted 3D Single Brand Emblem */}
            <div
              onClick={() => navigate('/home')}
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              <div className="relative w-11 h-11 rounded-2xl p-0.5 bg-gradient-to-b from-emerald-400 to-[#0F3D2E] shadow-[0_3px_0_#09261C,0_8px_16px_-4px_rgba(15,61,46,0.35)] group-hover:-translate-y-0.5 transition-transform">
                <img
                  src="/logo.jpg"
                  alt="GreenMart"
                  className="w-full h-full object-cover rounded-[14px]"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl sm:text-[22px] font-extrabold tracking-tight text-stone-900 dark:text-white leading-none">
                  Green<span className="text-emerald-600 dark:text-emerald-400">Mart</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 mt-1">
                  Fresh & Organic
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Location Pill (Desktop) */}
          <button
            onClick={() => navigate(user ? '/myaddress' : '/mycart')}
            className="hidden xl:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#F2F1EB] dark:bg-white/6 hover:bg-stone-200/80 dark:hover:bg-white/10 border border-stone-200/80 dark:border-white/10 transition-colors shrink-0 cursor-pointer text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-600/12 dark:bg-emerald-400/15 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
              <MapPin size={16} />
            </div>
            <div className="leading-tight">
              <div className="text-[11px] text-stone-500 dark:text-stone-400 font-medium">
                Giao nhanh 2H đến
              </div>
              <div className="text-[13px] font-bold text-stone-900 dark:text-stone-100 max-w-[135px] truncate">
                {activeAddressLabel}
              </div>
            </div>
          </button>

          {/* Tactile Command Search Bar (Desktop & Tablet) */}
          {!isMobile && (
            <form
              ref={searchWrapRef}
              onSubmit={handleSearch}
              className="flex-1 max-w-2xl relative"
            >
              <div
                className={`relative flex items-center rounded-2xl bg-[#F3F2EC] dark:bg-[#1B2420] border transition-all ${
                  searchFocused
                    ? 'border-emerald-600 bg-white dark:bg-[#1E2824] ring-4 ring-emerald-500/12 shadow-md'
                    : 'border-stone-200/90 dark:border-white/10 hover:border-stone-300'
                }`}
              >
                <Search className="ml-4 h-4 w-4 text-stone-400 shrink-0" />
                <input
                  className="w-full pl-3 pr-24 py-2.5 bg-transparent text-sm text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none font-medium"
                  placeholder="Tìm thịt sạch, rau củ Đà Lạt, trái cây nhập khẩu..."
                  value={searchTerm}
                  onFocus={() => setSearchFocused(true)}
                  onChange={e => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="p-1 text-stone-400 hover:text-stone-600 mr-1 cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
                <button
                  type="submit"
                  className="mr-1.5 px-4 py-1.5 rounded-xl bg-[#0F3D2E] hover:bg-[#16533F] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer shrink-0"
                >
                  Tìm kiếm
                </button>
              </div>

              {/* Popular Search Chips Dropdown */}
              {searchFocused && (
                <div className="absolute left-0 right-0 top-full mt-2 card-3d p-4 z-50 bg-white dark:bg-[#18211D]">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-2.5">
                    Xu hướng tìm kiếm hôm nay
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_SEARCHES.map(kw => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => handleQuickKeyword(kw)}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-white/8 text-stone-700 dark:text-stone-200 hover:bg-emerald-500/15 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors cursor-pointer"
                      >
                        {kw}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </form>
          )}

          {/* Desktop Action Buttons */}
          {!isMobile && (
            <div className="flex items-center gap-2.5 shrink-0">
              <ThemeToggle size="sm" />

              {/* Wishlist */}
              <button
                onClick={() => navigate('/wishlist')}
                className="relative w-10 h-10 rounded-xl bg-[#F3F2EC] dark:bg-white/8 hover:bg-stone-200/80 dark:hover:bg-white/15 flex items-center justify-center text-stone-700 dark:text-stone-200 transition-colors cursor-pointer"
                title="Sản phẩm yêu thích"
              >
                <Heart size={18} />
                {user && wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-extrabold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center border-2 border-white dark:border-[#111715]">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Notifications */}
              <div
                className="relative"
                onMouseEnter={handleDropdownEnter}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  type="button"
                  aria-label="Thông báo"
                  className="relative w-10 h-10 rounded-xl bg-[#F3F2EC] dark:bg-white/8 hover:bg-stone-200/80 dark:hover:bg-white/15 flex items-center justify-center text-stone-700 dark:text-stone-200 transition-colors cursor-pointer"
                >
                  <Bell size={18} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-extrabold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center border-2 border-white dark:border-[#111715]">
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}
                </button>
                {showDropdown && (
                  <div
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleDropdownLeave}
                    className="absolute top-full right-0 pt-2 z-[100] min-w-[380px]"
                  >
                    <div className="card-3d overflow-hidden bg-white dark:bg-[#18211D]">
                      <NotificationDropdownContent onClose={() => setShowDropdown(false)} />
                    </div>
                  </div>
                )}
              </div>

              {/* 3D Tactile Raised Cart Pill */}
              <CartIconWrapper>
                <button
                  onClick={() => navigate('/mycart')}
                  className="btn-3d-green px-3.5 py-2 rounded-2xl text-sm"
                  title="Giỏ hàng của bạn"
                >
                  <span id="cart-fly-icon" className="relative inline-flex items-center">
                    <ShoppingBag size={18} strokeWidth={2.3} />
                  </span>
                  <div className="flex flex-col items-start leading-none text-left">
                    <span className="text-[10px] font-semibold text-emerald-100 uppercase tracking-wider">
                      Giỏ ({cartCount})
                    </span>
                    <span className="text-[13px] font-extrabold text-white mt-0.5">
                      {cartCount > 0 ? `${cartSubtotal.toLocaleString('vi-VN')}₫` : '0₫'}
                    </span>
                  </div>
                </button>
              </CartIconWrapper>

              {/* Account / Auth Button */}
              {user ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="btn-3d-white px-3 py-2 rounded-2xl text-sm"
                  >
                    <div className="w-7 h-7 rounded-xl bg-[#0F3D2E] text-white flex items-center justify-center font-bold text-xs">
                      {user.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <span className="max-w-[96px] truncate font-bold text-xs">{user.name}</span>
                    <ChevronDown size={14} className="opacity-60" />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2.5 w-64 card-3d p-2 z-50 bg-white dark:bg-[#18211D]">
                      <div className="px-3 py-3 border-b border-stone-100 dark:border-white/10">
                        <p className="font-bold text-sm text-stone-900 dark:text-white truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-stone-500 dark:text-stone-400 truncate mt-0.5">
                          {user.email}
                        </p>
                      </div>

                      <div className="py-1.5 space-y-0.5">
                        {user.role === 'admin' && (
                          <button
                            onClick={() => {
                              navigate('/admin/dashboard');
                              setShowUserMenu(false);
                            }}
                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 transition-colors cursor-pointer"
                          >
                            <LayoutDashboard size={15} />
                            <span>Bảng điều khiển Admin</span>
                          </button>
                        )}

                        <button
                          onClick={() => {
                            navigate('/accountdetail');
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-white/8 transition-colors cursor-pointer"
                        >
                          <User size={16} className="text-stone-400" />
                          <span>Hồ sơ tài khoản</span>
                        </button>

                        <button
                          onClick={() => {
                            navigate('/myorder');
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-white/8 transition-colors cursor-pointer"
                        >
                          <Package size={16} className="text-stone-400" />
                          <span>Đơn hàng của tôi</span>
                        </button>

                        <button
                          onClick={() => {
                            navigate('/myvoucher');
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-white/8 transition-colors cursor-pointer"
                        >
                          <Gift size={16} className="text-stone-400" />
                          <span>Kho Voucher ưu đãi</span>
                        </button>

                        <button
                          onClick={() => {
                            navigate('/myaddress');
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-white/8 transition-colors cursor-pointer"
                        >
                          <MapPin size={16} className="text-stone-400" />
                          <span>Sổ địa chỉ nhận hàng</span>
                        </button>

                        <button
                          onClick={() => {
                            navigate('/wishlist');
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-white/8 transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <Heart size={16} className="text-stone-400" />
                            <span>Đã yêu thích</span>
                          </span>
                          {wishlistCount > 0 && (
                            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-600">
                              {wishlistCount}
                            </span>
                          )}
                        </button>
                      </div>

                      <div className="border-t border-stone-100 dark:border-white/10 pt-1.5">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer"
                        >
                          <LogOut size={16} />
                          <span>Đăng xuất</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="btn-3d-dark px-4 py-2.5 rounded-2xl text-xs sm:text-sm"
                >
                  <User size={16} />
                  <span>Đăng nhập</span>
                </button>
              )}
            </div>
          )}

          {/* Mobile Compact Actions */}
          {isMobile && (
            <div className="flex items-center gap-2 shrink-0">
              <CartIconWrapper>
                <button
                  onClick={() => navigate('/mycart')}
                  className="btn-3d-green px-3 py-2 rounded-xl text-xs"
                  title="Giỏ hàng"
                >
                  <span id="cart-fly-icon" className="relative inline-flex items-center">
                    <ShoppingBag size={16} />
                  </span>
                  <span className="font-extrabold">{cartCount}</span>
                </button>
              </CartIconWrapper>

              <button
                onClick={() => (user ? navigate('/accountdetail') : navigate('/login'))}
                className="btn-3d-white w-9 h-9 rounded-xl"
                title={user ? user.name : 'Đăng nhập'}
              >
                <User size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Search Bar Always Accessible */}
        {isMobile && (
          <div className="pb-3">
            <form onSubmit={handleSearch} className="relative flex items-center">
              <Search className="absolute left-3.5 h-4 w-4 text-stone-400 pointer-events-none" />
              <input
                className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-[#F3F2EC] dark:bg-white/8 border border-stone-200 dark:border-white/10 text-sm text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-emerald-600"
                placeholder="Tìm thực phẩm tươi ngon..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
              <button
                type="submit"
                className="absolute right-1.5 px-3 py-1.5 rounded-lg bg-[#0F3D2E] text-white text-xs font-bold"
              >
                Tìm
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Persistent Desktop Category Shelf */}
      <CategoryBar />

      {/* Mobile Drawer Menu */}
      {isMobile && showMobileMenu && (
        <div className="border-t border-stone-200 dark:border-white/10 bg-white dark:bg-[#141C19] px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between p-3 rounded-xl bg-stone-100 dark:bg-white/6">
            <span className="text-sm font-semibold">Giao diện Sáng / Tối</span>
            <ThemeToggle size="sm" />
          </div>

          {/* Categories Accordion */}
          <div className="rounded-xl border border-stone-200/80 dark:border-white/10 overflow-hidden">
            <button
              onClick={() => setShowMobileCategoryMenu(!showMobileCategoryMenu)}
              className="w-full flex items-center justify-between p-3.5 text-sm font-bold bg-stone-50 dark:bg-white/5"
            >
              <span>Danh mục ngành hàng</span>
              <ChevronDown
                size={16}
                className={`transition-transform ${showMobileCategoryMenu ? 'rotate-180' : ''}`}
              />
            </button>

            {showMobileCategoryMenu && (
              <div className="p-2 space-y-1 bg-white dark:bg-[#141C19]">
                {categories
                  .filter(c => c.status === 'active')
                  .map(cat => (
                    <div key={cat.id} className="space-y-1">
                      <button
                        onClick={() => {
                          navigate(`/category/${encodeURIComponent(cat.name)}`);
                          setShowMobileMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-100 hover:bg-emerald-50 dark:hover:bg-white/8"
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
                              className="px-2.5 py-1 rounded-lg text-xs bg-stone-100 dark:bg-white/8 text-stone-600 dark:text-stone-300"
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
              className="flex items-center gap-2 p-3 rounded-xl bg-orange-500/10 text-orange-700 dark:text-orange-400 font-bold text-xs"
            >
              <Zap size={16} />
              <span>Flash Deal</span>
            </button>
            <button
              onClick={() => navigate('/wishlist')}
              className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-400 font-bold text-xs"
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
              className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold text-xs"
            >
              <Gift size={16} />
              <span>Vòng quay voucher</span>
            </button>
            {user && (
              <button
                onClick={() => navigate('/myorder')}
                className="flex items-center gap-2 p-3 rounded-xl bg-stone-100 dark:bg-white/8 text-stone-800 dark:text-stone-200 font-bold text-xs"
              >
                <Package size={16} />
                <span>Đơn hàng</span>
              </button>
            )}
          </div>

          {user ? (
            <div className="pt-2 border-t border-stone-200 dark:border-white/10 flex items-center justify-between">
              <button
                onClick={() => navigate('/notification-settings')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-stone-600 dark:text-stone-300"
              >
                <Settings size={15} />
                <span>Cài đặt tài khoản</span>
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600"
              >
                <LogOut size={15} />
                <span>Đăng xuất</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="btn-3d-green w-full py-3 rounded-xl text-sm"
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
