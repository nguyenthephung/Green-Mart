import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Sparkles } from 'lucide-react';
import { useProductStore } from '../../../stores/useProductStore';
import { useCartStore } from '../../../stores/useCartStore';
import { optimizeImageUrl } from '../../../utils/imageOptimizer';

interface SmartRecommendationsProps {
  maxItems?: number;
}

export default function SmartRecommendations({ maxItems = 4 }: SmartRecommendationsProps) {
  const navigate = useNavigate();
  const { products } = useProductStore();
  const { items: cartItems, addToCart } = useCartStore();

  const recommendations = useMemo(() => {
    if (!products || products.length === 0) return [];

    const activeProducts = products.filter((p: any) => p.status === 'active');
    const cartIds = new Set(cartItems.map(i => String((i as any).productId || i.id)));
    const cartCategories = new Set<string>();

    cartItems.forEach(item => {
      const found = activeProducts.find(p => String(p.id || (p as any)._id) === String(item.id));
      if (found?.category) cartCategories.add(found.category);
    });

    const sameCategory = activeProducts.filter(
      p => cartCategories.has(p.category) && !cartIds.has(String(p.id || (p as any)._id))
    );

    const others = activeProducts.filter(
      p =>
        !cartIds.has(String(p.id || (p as any)._id)) &&
        !sameCategory.some(s => String(s.id || (s as any)._id) === String(p.id || (p as any)._id))
    );

    return [...sameCategory, ...others].slice(0, maxItems);
  }, [products, cartItems, maxItems]);

  if (recommendations.length === 0) return null;

  return (
    <div className="card-3d p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles size={16} className="text-emerald-600" />
        <h3 className="font-display text-base sm:text-lg font-extrabold text-stone-900 dark:text-white">
          Thường được mua kèm
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {recommendations.map((item: any) => {
          const itemId = String(item._id || item.id);
          const displayPrice =
            item.isSale && typeof item.salePrice === 'number' ? item.salePrice : item.price;

          return (
            <div
              key={`rec-${itemId}`}
              className="p-2.5 rounded-2xl bg-[#F6F5F0] dark:bg-white/5 border border-stone-200/70 dark:border-white/10 flex flex-col justify-between group"
            >
              <div
                onClick={() => navigate(`/productdetail/${itemId}`)}
                className="cursor-pointer space-y-2"
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-white dark:bg-stone-800 p-1">
                  <img
                    src={optimizeImageUrl(item.image, 260)}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform"
                  />
                </div>
                <h4 className="text-xs font-bold text-stone-800 dark:text-stone-100 line-clamp-2 min-h-[32px]">
                  {item.name}
                </h4>
              </div>

              <div className="pt-2 flex items-center justify-between gap-1">
                <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                  {Number(displayPrice || 0).toLocaleString('vi-VN')}₫
                </span>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      id: itemId,
                      name: item.name,
                      price: displayPrice,
                      image: item.image,
                      unit: item.unit || '',
                      quantity: item.type === 'weight' ? 0 : 1,
                      type: item.type,
                      weight: item.type === 'weight' ? 1 : undefined,
                    })
                  }
                  className="btn-3d-green w-7 h-7 rounded-lg"
                  title="Thêm nhanh"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
