import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useEffect, useMemo } from 'react';
import { Search, ArrowLeft } from 'lucide-react';
import ProductCard from '../../components/Guest/home/ProductCard';
import { useCartStore } from '../../stores/useCartStore';
import { useProductStore } from '../../stores/useProductStore';
import { useSEO } from '../../hooks/useSEO';
import BannerManager from '../../components/Guest/BannerManager';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const SearchPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const query = useQuery();
  const rawSearch = query.get('search')?.trim() || '';
  const searchTerm = rawSearch.toLowerCase();

  useSEO({
    page: 'search',
    data: { searchTerm: rawSearch },
  });

  const fetchAllProducts = useProductStore(state => state.fetchAll);
  const products = useProductStore(state => state.products);
  const addToCart = useCartStore(state => state.addToCart);

  useEffect(() => {
    fetchAllProducts();
  }, [location.pathname, fetchAllProducts]);

  const filteredProducts = useMemo(() => {
    return products.filter(
      product =>
        product.status === 'active' &&
        (product.name.toLowerCase().includes(searchTerm) ||
          product.category?.toLowerCase().includes(searchTerm))
    );
  }, [products, searchTerm]);

  const handleAddToCart = (item: any) => {
    const id = String(item._id || item.id);
    addToCart({
      id,
      name: item.name,
      price: item.isSale && typeof item.salePrice === 'number' ? item.salePrice : item.price,
      image: item.image,
      unit: item.unit || '',
      quantity: item.type === 'weight' ? 0 : 1,
      type: item.type,
      weight: item.type === 'weight' ? 1 : undefined,
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] dark:bg-[#0E1311]">
      <BannerManager page="search" />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Card */}
        <div className="card-3d p-6 sm:p-8 mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-stone-500 mb-2">
              <Link to="/home" className="hover:text-emerald-700">
                Trang chủ
              </Link>
              <span>/</span>
              <span>Tìm kiếm</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white">
              {rawSearch ? (
                <>
                  Kết quả cho <span className="text-emerald-700 dark:text-emerald-400">“{rawSearch}”</span>
                </>
              ) : (
                'Tìm kiếm sản phẩm'
              )}
            </h1>
            <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
              Tìm thấy <strong className="text-stone-900 dark:text-white">{filteredProducts.length}</strong> mặt
              hàng phù hợp
            </p>
          </div>

          <button
            onClick={() => navigate('/category')}
            className="btn-3d-white px-4 py-2.5 rounded-xl text-xs sm:text-sm w-fit"
          >
            <ArrowLeft size={15} />
            <span>Xem tất cả ngành hàng</span>
          </button>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="card-3d p-12 text-center max-w-lg mx-auto my-8 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-white/8 flex items-center justify-center mx-auto text-stone-500">
              <Search size={22} />
            </div>
            <h3 className="font-display text-xl font-extrabold text-stone-900 dark:text-white">
              Không tìm thấy sản phẩm phù hợp
            </h3>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Hãy thử tìm với từ khóa ngắn gọn hơn như “thịt bò”, “trứng”, “rau” hoặc duyệt theo
              ngành hàng.
            </p>
            <button
              onClick={() => navigate('/category')}
              className="btn-3d-green px-5 py-2.5 rounded-xl text-sm mx-auto"
            >
              Khám phá kệ hàng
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
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
