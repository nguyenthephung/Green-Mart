import { useLocation, useNavigate } from 'react-router-dom';
import { useCategoryStore } from '../../stores/useCategoryStore';
import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Flame, Tag } from 'lucide-react';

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
  if (activeCategories.length === 0) return null;

  return (
    <div
      ref={navRef}
      className="hidden lg:block border-t border-[#E6DEC5] dark:border-white/10 bg-[#FDF9EE] dark:bg-[#1B1E16]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 py-2 flex-wrap">
          <button
            onClick={() => navigate('/category')}
            className={`px-3 py-1 rounded-lg text-[13px] font-bold transition-colors cursor-pointer ${
              location.pathname === '/category'
                ? 'bg-[#252721] text-[#FDF9EE] dark:bg-[#F4C44E] dark:text-[#252721]'
                : 'text-[#252721] dark:text-stone-200 hover:bg-[#F2E9CF] dark:hover:bg-white/10'
            }`}
          >
            Tất cả quầy hàng
          </button>

          <button
            onClick={() => navigate('/flash-sale')}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-[13px] font-bold transition-colors cursor-pointer ${
              location.pathname.startsWith('/flash-sale')
                ? 'bg-[#DC8458] text-white'
                : 'text-[#B55428] dark:text-[#F4A67E] hover:bg-[#F7E3D4] dark:hover:bg-white/10'
            }`}
          >
            <Flame size={13} className="fill-current" />
            <span>Flash Deal</span>
          </button>

          <button
            onClick={() => navigate('/category?sale=true')}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-[13px] font-bold text-[#1F5C3A] dark:text-[#A7BF5E] hover:bg-[#EAF1D8] dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Tag size={13} />
            <span>Ưu đãi</span>
          </button>

          <div className="h-4 w-px bg-[#D9D0B4] dark:bg-white/15 mx-1" />

          {activeCategories.slice(0, 6).map(category => {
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
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer ${
                    isOpen || isActiveRoute
                      ? 'bg-[#F4C44E] text-[#252721] font-bold'
                      : 'text-[#4A4B42] dark:text-stone-300 hover:bg-[#F2E9CF] dark:hover:bg-white/10 hover:text-[#252721]'
                  }`}
                >
                  <span>{category.name}</span>
                  {hasSubs && (
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  )}
                </button>

                {isOpen && hasSubs && (
                  <div className="absolute top-full left-0 pt-2 z-50 w-60">
                    <div className="card-3d p-2 bg-white dark:bg-[#22251C] border border-[#252721]/15">
                      <div className="px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#6D6E62] border-b border-[#EAE3CE] dark:border-white/10">
                        {category.name}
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
                            className="w-full text-left px-3 py-2 rounded-lg text-[13px] font-semibold text-[#252721] dark:text-stone-200 hover:bg-[#FAF3DF] dark:hover:bg-white/10 flex items-center justify-between cursor-pointer"
                          >
                            <span>{sub}</span>
                            <span className="text-xs text-[#1F5C3A] dark:text-[#A7BF5E]">→</span>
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
