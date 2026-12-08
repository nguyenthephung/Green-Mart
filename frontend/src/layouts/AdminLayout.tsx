import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  LayoutDashboard,
  LineChart,
  Package,
  FolderTree,
  Users,
  Receipt,
  Ticket,
  Image,
  Zap,
  LogOut,
  Bell,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
  Store,
} from 'lucide-react';
import ThemeToggle from '../components/ui/ThemeToggle';
import { useNotificationStore } from '../stores/useNotificationStore';
import { useUserStore } from '../stores/useUserStore';
import { useResponsive } from '../hooks/useResponsive';
import NotificationDropdownContent from '../components/Guest/Notification/NotificationDropdownContent';
import AdminProfileModal from '../components/Admin/Profile/AdminProfileModal';
import AdminSettingsModal from '../components/Admin/Profile/AdminSettingsModal';
import { useAdminAutoScroll } from '../hooks/useAdminAutoScroll';

const adminMenu = [
  { label: 'Tổng quan hôm nay', path: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Phân tích & Báo cáo', path: '/admin/analytics', icon: LineChart },
  { label: 'Quản lý sản phẩm', path: '/admin/products', icon: Package },
  { label: 'Quản lý danh mục', path: '/admin/categories', icon: FolderTree },
  { label: 'Quản lý khách hàng', path: '/admin/users', icon: Users },
  { label: 'Quản lý đơn hàng', path: '/admin/orders', icon: Receipt },
  { label: 'Mã giảm giá Voucher', path: '/admin/vouchers', icon: Ticket },
  { label: 'Quản lý Banner', path: '/admin/banners', icon: Image },
  { label: 'Chiến dịch Flash Sale', path: '/admin/flash-sales', icon: Zap },
];

const AdminLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const { user, logout } = useUserStore();
  const { unreadCount, fetchUnreadCount } = useNotificationStore();
  const { isMobile, isTablet } = useResponsive();

  useEffect(() => {
    setIsCollapsed(isMobile || isTablet);
  }, [isMobile, isTablet]);

  useAdminAutoScroll({
    behavior: 'smooth',
    delay: 150,
    enabledRoutes: ['/admin'],
  });

  const handleLogout = () => {
    logout();
    navigate('/home');
  };

  useEffect(() => {
    if (user) {
      fetchUnreadCount();
      const interval = setInterval(fetchUnreadCount, 30000);
      return () => clearInterval(interval);
    }
  }, [user, fetchUnreadCount]);

  const currentPage = adminMenu.find(item => item.path === location.pathname);
  const CurrentIcon = currentPage?.icon || LayoutDashboard;

  return (
    <div className="min-h-screen flex bg-[#F7F6F2] dark:bg-[#0E1311] text-stone-900 dark:text-stone-100">
      {isMobile && showMobileSidebar && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-40"
          onClick={() => setShowMobileSidebar(false)}
        />
      )}

      {/* Clean Botanical Dark Sidebar */}
      <aside
        className={`${
          isMobile ? (showMobileSidebar ? 'translate-x-0' : '-translate-x-full') : ''
        } ${isCollapsed && !isMobile ? 'w-20' : 'w-68'} ${
          isMobile ? 'fixed inset-y-0 left-0 z-50' : 'relative'
        } bg-[#0F3D2E] text-white flex flex-col transition-all duration-250 border-r border-white/10 shrink-0`}
      >
        {/* Brand Header */}
        <div className="h-17 flex items-center justify-between px-4 border-b border-white/10">
          <div className="flex items-center gap-3 overflow-hidden">
            <img
              src="/logo.jpg"
              alt="GreenMart"
              className="w-9 h-9 rounded-xl object-cover shrink-0 shadow-md"
            />
            {(!isCollapsed || isMobile) && (
              <div className="leading-tight truncate">
                <div className="font-display text-lg font-extrabold">GreenMart</div>
                <div className="text-[10px] uppercase tracking-widest text-emerald-300 font-bold">
                  Admin Console
                </div>
              </div>
            )}
          </div>

          {!isMobile && (
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              title={isCollapsed ? 'Mở rộng' : 'Thu gọn'}
            >
              {isCollapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {adminMenu.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => isMobile && setShowMobileSidebar(false)}
                title={item.label}
                className={`flex items-center ${
                  isCollapsed && !isMobile ? 'justify-center' : 'gap-3'
                } px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-emerald-500 text-white shadow-[0_3px_0_#116932]'
                    : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon size={18} className="shrink-0" />
                {(!isCollapsed || isMobile) && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}

          <div className="pt-3 mt-3 border-t border-white/10 space-y-1">
            <Link
              to="/home"
              className={`flex items-center ${
                isCollapsed && !isMobile ? 'justify-center' : 'gap-3'
              } px-3.5 py-2.5 rounded-xl text-sm font-semibold text-emerald-200 hover:bg-white/10`}
            >
              <Store size={18} className="shrink-0" />
              {(!isCollapsed || isMobile) && <span>Xem trang cửa hàng</span>}
            </Link>

            <button
              onClick={handleLogout}
              className={`w-full flex items-center ${
                isCollapsed && !isMobile ? 'justify-center' : 'gap-3'
              } px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-300 hover:bg-rose-500/20 cursor-pointer`}
            >
              <LogOut size={18} className="shrink-0" />
              {(!isCollapsed || isMobile) && <span>Đăng xuất</span>}
            </button>
          </div>
        </nav>

        {/* Admin User Footer */}
        <div className="p-3 border-t border-white/10 relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className={`w-full flex items-center ${
              isCollapsed && !isMobile ? 'justify-center' : 'gap-3'
            } p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer`}
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
              {user?.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            {(!isCollapsed || isMobile) && (
              <div className="flex-1 text-left min-w-0">
                <div className="text-xs font-bold text-white truncate">
                  {user?.name || 'Quản trị viên'}
                </div>
                <div className="text-[11px] text-emerald-200/70 truncate">
                  {user?.email || 'admin@greenmart.com'}
                </div>
              </div>
            )}
          </button>

          {showProfile && (!isCollapsed || isMobile) && (
            <div className="absolute bottom-full left-3 right-3 mb-2 card-3d p-1.5 bg-white dark:bg-[#18211D] text-stone-800 dark:text-stone-100 z-50">
              <button
                onClick={() => {
                  setShowProfile(false);
                  setShowProfileModal(true);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-stone-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <User size={14} />
                <span>Hồ sơ cá nhân</span>
              </button>
              <button
                onClick={() => {
                  setShowProfile(false);
                  setShowSettingsModal(true);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-stone-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <Settings size={14} />
                <span>Cài đặt</span>
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-17 bg-white/90 dark:bg-[#141C19]/90 backdrop-blur-md border-b border-stone-200/80 dark:border-white/10 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isMobile && (
              <button
                onClick={() => setShowMobileSidebar(!showMobileSidebar)}
                className="btn-3d-white w-9 h-9 rounded-xl"
              >
                {showMobileSidebar ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}
            <div className="w-9 h-9 rounded-xl bg-emerald-600/12 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <CurrentIcon size={18} />
            </div>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-extrabold">
                {currentPage?.label || 'Quản trị hệ thống'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle size="sm" />
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="btn-3d-white w-9 h-9 rounded-xl relative"
              >
                <Bell size={16} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 z-50">
                  <NotificationDropdownContent onClose={() => setShowNotifications(false)} />
                </div>
              )}
            </div>
          </div>
        </header>

        <div
          className="flex-1 p-4 sm:p-6 lg:p-8 admin-layout-container overflow-y-auto"
          data-main-content
        >
          <Outlet />
        </div>
      </main>

      <AdminProfileModal isOpen={showProfileModal} onClose={() => setShowProfileModal(false)} />
      <AdminSettingsModal isOpen={showSettingsModal} onClose={() => setShowSettingsModal(false)} />
    </div>
  );
};

export default AdminLayout;
