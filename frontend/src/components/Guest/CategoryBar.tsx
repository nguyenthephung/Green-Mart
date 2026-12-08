import { useLocation, useNavigate } from 'react-router-dom';
import { useCategoryStore } from '../../stores/useCategoryStore';
import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Flame, LayoutGrid, Sparkles, Tag } from 'lucide-react';

const hiddenOnRoutes = [
  '/login',
  '/register',
  '/admin',
  '/checkout',
  '/accountdetail',
  '/myorder',
  '/myaddress',
  '/notification-settings',
  '/myvoucher',
  '/payment-result',
  '/guest-checkout',
  '/order-success',
  '/guest-order-success',
];

const CategoryBar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const categories = useCategoryStore(state => state.categories);
  const [activeParent, setActiveParent] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveParent(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setActiveParent(null);
  }, [location.pathname]);

  if (hiddenOnRoutes.some(route => location.pathname.startsWith(route))) return null;

  const activeCategories = categories.filter(c => c.status === 'active');

  return (
    <div
      ref={navRef}
      className="hidden lg:block border-t border-stone-200/80 dark:border-white/10 bg-[#FAF9F5]/95 dark:bg-[#121916]/95"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 py-2 overflow-visible flex-wrap">
          {/* All Products Pill */}
          <button
            onClick={() => navigate('/category')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
              location.pathname === '/category'
                ? 'bg-[#0F3D2E] text-white shadow-sm'
                : 'bg-stone-200/60 dark:bg-white/8 text-stone-800 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-white/15'
            }`}
          >
            <LayoutGrid size={14} className="text-emerald-600 dark:text-emerald-400" />
            <span>Tất cả ngành hàng</span>
          </button>

          {/* Flash Sale Pill */}
          <button
            onClick={() => navigate('/flash-sale')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
              location.pathname.startsWith('/flash-sale')
                ? 'bg-orange-600 text-white shadow-sm'
                : 'bg-orange-500/10 text-orange-700 dark:text-orange-400 hover:bg-orange-500/20'
            }`}
          >
            <Flame size={14} className="fill-current" />
            <span>Flash Deal</span>
          </button>

          {/* Sale Filter Pill */}
          <button
            onClick={() => navigate('/category?sale=true')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[13px] font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/10 transition-colors cursor-pointer"
          >
            <Tag size={13} />
            <span>Khuyến mãi hôm nay</span>
          </button>

          <div className="h-4 w-px bg-stone-300/80 dark:bg-white/10 mx-1" />

          {/* Dynamic Parent Categories with 3D Dropdown */}
          {activeCategories.slice(0, 7).map(category => {
            const hasSubs = Array.isArray(category.subs) && category.subs.length > 0;
            const isOpen = activeParent === category.id;
            const isActiveRoute = decodeURIComponent(location.pathname).includes(category.name);

            return (
              <div
                key={category.id}
                className="relative"
                onMouseEnter={() => hasSubs && setActiveParent(category.id)}
                onMouseLeave={() => hasSubs && setActiveParent(null)}
              >
                <button
                  onClick={() => {
                    navigate(`/category/${encodeURIComponent(category.name)}`);
                    setActiveParent(null);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[13px] font-medium transition-all cursor-pointer ${
                    isOpen || isActiveRoute
                      ? 'bg-white dark:bg-white/10 text-emerald-700 dark:text-emerald-300 shadow-xs ring-1 ring-stone-200/80 dark:ring-white/10 font-semibold'
                      : 'text-stone-700 dark:text-stone-300 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-white/80 dark:hover:bg-white/5'
                  }`}
                >
                  <span>{category.name}</span>
                  {hasSubs && (
                    <ChevronDown
                      size={13}
                      className={`opacity-70 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-emerald-600' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Clean 3D Elevated Subcategory Panel */}
                {isOpen && hasSubs && (
                  <div className="absolute top-full left-0 pt-2 z-50 w-64">
                    <div className="card-3d p-2 bg-white dark:bg-[#18211D]">
                      <div className="px-3 py-2 border-b border-stone-100 dark:border-white/10 flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-400">
                          {category.name}
                        </span>
                        <Sparkles size={12} className="text-emerald-500" />
                      </div>
                      <div className="py-1 max-h-72 overflow-y-auto">
                        {category.subs.map((sub, idx) => (
                          <button
                            key={idx}
                            onClick={e => {
                              e.stopPropagation();
                              navigate(`/category/${encodeURIComponent(sub)}`);
                              setActiveParent(null);
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium text-stone-700 dark:text-stone-200 hover:bg-emerald-50 dark:hover:bg-emerald-500/15 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors flex items-center justify-between group cursor-pointer"
                          >
                            <span>{sub}</span>
                            <span className="text-xs opacity-0 group-hover:opacity-100 text-emerald-600 transition-opacity">
                              →
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default CategoryBar;
