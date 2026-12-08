import { useParams, useSearchParams, useNavigate, useLocation, Link } from 'react-router-dom';
import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  SlidersHorizontal,
  Tag,
  Sparkles,
  LayoutGrid,
  RotateCcw,
} from 'lucide-react';
import type { Product } from '../../types/Product';
import { useProductStore } from '../../stores/useProductStore';
import { useCategoryStore } from '../../stores/useCategoryStore';
import { useFlashSaleStore } from '../../stores/useFlashSaleStore';
import { useCartStore } from '../../stores/useCartStore';
import ProductCard from '../../components/Guest/home/ProductCard';

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const fetchAllProducts = useProductStore(state => state.fetchAll);
  const products = useProductStore(state => state.products);
  const loading = useProductStore(state => state.loading);

  const categories = useCategoryStore(state => state.categories);
  const fetchCategories = useCategoryStore(state => state.fetchCategories);

  const addToCart = useCartStore(state => state.addToCart);
  const { fetchActiveFlashSales, getFlashSaleForProduct } = useFlashSaleStore();

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const [filterType, setFilterType] = useState<'all' | 'sale' | 'featured'>(() => {
    if (searchParams.get('sale') === 'true') return 'sale';
    if (searchParams.get('featured') === 'true') return 'featured';
    return 'all';
  });

  useEffect(() => {
    if (searchParams.get('sale') === 'true') setFilterType('sale');
    else if (searchParams.get('featured') === 'true') setFilterType('featured');
    else setFilterType('all');
  }, [searchParams]);

  useEffect(() => {
    fetchAllProducts();
    fetchCategories();
    fetchActiveFlashSales();
  }, [location.pathname, fetchAllProducts, fetchCategories, fetchActiveFlashSales]);

  const activeCategories = useMemo(
    () => categories.filter(cat => cat.status === 'active'),
    [categories]
  );

  const currentParentCategory = useMemo(() => {
    if (!category) return null;
    const directParent = activeCategories.find(cat => cat.name === category);
    if (directParent) return directParent;
    return activeCategories.find(cat => Array.isArray(cat.subs) && cat.subs.includes(category));
  }, [category, activeCategories]);

  const currentSubcategories = useMemo(() => {
    return currentParentCategory?.subs || [];
  }, [currentParentCategory]);

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        if (p.status !== 'active') return false;
        let categoryMatch = true;
        if (category) {
          const parentCat = activeCategories.find(cat => cat.name === category);
          if (parentCat && parentCat.subs) {
            categoryMatch = parentCat.subs.includes(p.category);
          } else {
            categoryMatch = p.category === category;
          }
        }
        const searchMatch = p.name?.toLowerCase().includes(search.toLowerCase().trim());
        let typeMatch = true;
        if (filterType === 'sale') typeMatch = !!p.isSale;
        else if (filterType === 'featured') typeMatch = !!(p as any).isFeatured;
        return categoryMatch && searchMatch && typeMatch;
      })
      .sort((a, b) => {
        const priceA =
          typeof (a as any).salePrice === 'number' && a.isSale
            ? (a as any).salePrice
            : (a as any).price;
        const priceB =
          typeof (b as any).salePrice === 'number' && b.isSale
            ? (b as any).salePrice
            : (b as any).price;
        if (sort === 'price-asc') return priceA - priceB;
        if (sort === 'price-desc') return priceB - priceA;
        return 0;
      });
  }, [products, category, search, filterType, sort, activeCategories]);

  const handleAddToCart = (item: Product) => {
    const productId = String((item as any)._id || item.id);
    const flashSaleInfo = getFlashSaleForProduct(productId);
    const price = flashSaleInfo
      ? flashSaleInfo.product.flashSalePrice
      : item.isSale && typeof item.salePrice === 'number'
        ? item.salePrice
        : item.price;

    addToCart({
      id: productId,
      name: item.name,
      price,
      image: item.image,
      unit: item.unit || '',
      quantity: item.type === 'weight' ? 0 : 1,
      type: item.type,
      weight: item.type === 'weight' ? 1 : undefined,
      flashSale: flashSaleInfo
        ? {
            flashSaleId: flashSaleInfo.flashSale._id,
            isFlashSale: true,
            originalPrice: flashSaleInfo.product.originalPrice,
            discountPercentage: flashSaleInfo.product.discountPercentage,
          }
        : undefined,
    });
  };

  const pageTitle = category
    ? currentParentCategory && currentParentCategory.name !== category
      ? category
      : category
    : filterType === 'sale'
      ? 'Kệ hàng khuyến mãi hôm nay'
      : filterType === 'featured'
        ? 'Sản phẩm tuyển chọn nổi bật'
        : 'Tất cả sản phẩm tươi ngon';

  return (
    <div className="min-h-screen bg-[#F7F6F2] dark:bg-[#0E1311]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* Top Department Hero Card */}
        <div className="rounded-3xl bg-[#0F3D2E] text-white p-6 sm:p-8 mb-6 shadow-[0_5px_0_#08241B,0_18px_36px_-12px_rgba(15,61,46,0.35)] border border-emerald-400/15">
          <nav className="flex items-center gap-2 text-xs text-emerald-200/80 font-medium mb-2">
            <Link to="/home" className="hover:text-white">
              Trang chủ
            </Link>
            <span>/</span>
            <Link to="/category" className="hover:text-white">
              Ngành hàng
            </Link>
            {currentParentCategory && (
              <>
                <span>/</span>
                <button
                  onClick={() => navigate(`/category/${encodeURIComponent(currentParentCategory.name)}`)}
                  className="hover:text-white cursor-pointer"
                >
                  {currentParentCategory.name}
                </button>
              </>
            )}
            {category && currentParentCategory?.name !== category && (
              <>
                <span>/</span>
                <span className="text-white font-bold">{category}</span>
              </>
            )}
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                {pageTitle}
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100/80 mt-1.5 max-w-2xl">
                {currentParentCategory?.description ||
                  'Thực phẩm tươi sạch bảo quản chuẩn nhiệt độ, giao tận bếp trong 2 giờ.'}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/10 border border-white/15 text-xs font-bold shrink-0 w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>{filteredProducts.length} mặt hàng sẵn có</span>
            </div>
          </div>
        </div>

        {/* Tactile Filter & Controls Panel */}
        <div className="card-3d p-4 sm:p-5 mb-7 space-y-4">
          {/* Row 1: Parent Category Shelf */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              onClick={() => navigate('/category')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                !category
                  ? 'bg-[#0F3D2E] text-white shadow-[0_2px_0_#071f17]'
                  : 'bg-[#F3F2EC] dark:bg-white/6 text-stone-700 dark:text-stone-200 hover:bg-stone-200/80'
              }`}
            >
              Tất cả quầy hàng
            </button>

            {activeCategories.map(cat => {
              const active = category === cat.name || currentParentCategory?.id === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => navigate(`/category/${encodeURIComponent(cat.name)}`)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0F3D2E] text-white shadow-[0_2px_0_#071f17]'
                      : 'bg-[#F3F2EC] dark:bg-white/6 text-stone-700 dark:text-stone-200 hover:bg-stone-200/80'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Row 2: Subcategory Pills when inside a Parent Category */}
          {currentParentCategory && currentSubcategories.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-stone-200/70 dark:border-white/10">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 mr-1">
                Phân loại:
              </span>
              <button
                onClick={() => navigate(`/category/${encodeURIComponent(currentParentCategory.name)}`)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  category === currentParentCategory.name
                    ? 'bg-emerald-600 text-white'
                    : 'bg-stone-100 dark:bg-white/6 text-stone-600 dark:text-stone-300 hover:bg-emerald-50'
                }`}
              >
                Tất cả {currentParentCategory.name}
              </button>
              {currentSubcategories.map(sub => (
                <button
                  key={sub}
                  onClick={() => navigate(`/category/${encodeURIComponent(sub)}`)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    sub === category
                      ? 'bg-emerald-600 text-white'
                      : 'bg-stone-100 dark:bg-white/6 text-stone-600 dark:text-stone-300 hover:bg-emerald-50 dark:hover:bg-white/12'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}

          {/* Row 3: Type Filter Tabs + Search Within Shelf + Price Sort */}
          <div className="pt-2 border-t border-stone-200/70 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setFilterType('all')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                  filterType === 'all'
                    ? 'bg-emerald-600 text-white shadow-[0_2px_0_#116932]'
                    : 'bg-[#F3F2EC] dark:bg-white/6 text-stone-700 dark:text-stone-300'
                }`}
              >
                <LayoutGrid size={13} />
                <span>Tất cả</span>
              </button>
              <button
                onClick={() => setFilterType('sale')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                  filterType === 'sale'
                    ? 'bg-rose-600 text-white shadow-[0_2px_0_#9f1239]'
                    : 'bg-[#F3F2EC] dark:bg-white/6 text-stone-700 dark:text-stone-300'
                }`}
              >
                <Tag size={13} />
                <span>Đang giảm giá</span>
              </button>
              <button
                onClick={() => setFilterType('featured')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                  filterType === 'featured'
                    ? 'bg-amber-600 text-white shadow-[0_2px_0_#92400e]'
                    : 'bg-[#F3F2EC] dark:bg-white/6 text-stone-700 dark:text-stone-300'
                }`}
              >
                <Sparkles size={13} />
                <span>Tuyển chọn</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative flex-1 sm:w-64">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
                />
                <input
                  type="text"
                  placeholder="Lọc nhanh theo tên..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F3F2EC] dark:bg-white/6 border border-stone-200 dark:border-white/10 text-xs sm:text-sm font-medium focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="relative flex items-center">
                <SlidersHorizontal
                  size={14}
                  className="absolute left-3 text-stone-400 pointer-events-none"
                />
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="pl-8 pr-4 py-2 rounded-xl bg-[#F3F2EC] dark:bg-[#1B2420] border border-stone-200 dark:border-white/10 text-xs sm:text-sm font-semibold text-stone-800 dark:text-stone-200 focus:outline-none focus:border-emerald-600 cursor-pointer"
                >
                  <option value="default">Sắp xếp: Mặc định</option>
                  <option value="price-asc">Giá: Thấp → Cao</option>
                  <option value="price-desc">Giá: Cao → Thấp</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {loading && products.length === 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {[...Array(8)].map((_, idx) => (
              <div key={idx} className="card-3d p-3.5 space-y-3 animate-pulse">
                <div className="aspect-square rounded-2xl bg-stone-200/70 dark:bg-white/8" />
                <div className="h-4 bg-stone-200/70 dark:bg-white/8 rounded w-3/4" />
                <div className="h-5 bg-stone-200/70 dark:bg-white/8 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="card-3d p-12 text-center max-w-lg mx-auto my-8 space-y-3">
            <h3 className="font-display text-xl font-extrabold text-stone-900 dark:text-white">
              Chưa có sản phẩm khớp bộ lọc
            </h3>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Hãy thử xóa từ khóa lọc hoặc xem toàn bộ các quầy thực phẩm tươi sống khác.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setFilterType('all');
                setSort('default');
                navigate('/category');
              }}
              className="btn-3d-green px-5 py-2.5 rounded-xl text-xs sm:text-sm mx-auto"
            >
              <RotateCcw size={14} />
              <span>Đặt lại bộ lọc</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5 mb-12">
            {filteredProducts.map(product => {
              const { descriptionImages, ...rest } = product as any;
              const productForCart = {
                ...rest,
                _id: String((product as any)._id || product.id),
                unit: product.unit || '',
              };
              const isHot = filterType === 'featured' || (product as any).isFeatured;
              return (
                <ProductCard
                  key={String((product as any)._id || product.id)}
                  product={{
                    id: product.id || (product as any)._id,
                    name: product.name,
                    price: product.price,
                    salePrice: product.salePrice,
                    isSale: product.isSale,
                    image: product.image,
                    category: product.category,
                    unit: product.unit || '',
                    averageRating: (product as any).averageRating,
                    totalRatings: (product as any).totalRatings,
                  }}
                  quantity={1}
                  onAddToCart={() => handleAddToCart(productForCart)}
                  showSaleBadge={true}
                  showHotBadge={isHot}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
