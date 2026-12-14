import { Minus, Plus, Trash2, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { optimizeImageUrl } from '../../../utils/imageOptimizer';

interface CartItemProps {
  item: {
    id: string;
    name: string;
    price: number;
    originalPrice: number;
    image: string;
    quantity: number;
    unit?: string;
    type?: 'count' | 'weight';
    weight?: number;
    flashSale?: {
      flashSaleId: string;
      isFlashSale: boolean;
      originalPrice: number;
      discountPercentage: number;
      quantity?: number;
      sold?: number;
    };
  };
  onQuantityChange: (
    id: string,
    value: number,
    unit?: string,
    type?: 'count' | 'weight',
    flashSale?: any
  ) => void;
  onRemove: (id: string, unit?: string, type?: 'count' | 'weight', flashSale?: any) => void;
}

export default function CartItem({ item, onQuantityChange, onRemove }: CartItemProps) {
  const handleDecrease = () => {
    if (item.type === 'weight') return;
    if (item.quantity <= 1) {
      onRemove(item.id, item.unit, item.type, item.flashSale);
    } else {
      onQuantityChange(item.id, item.quantity - 1, item.unit, item.type, item.flashSale);
    }
  };

  const handleIncrease = () => {
    if (item.type === 'weight') return;
    if (item.flashSale?.isFlashSale && item.flashSale.quantity) {
      const maxQty = (item.flashSale.quantity || 0) - (item.flashSale.sold || 0);
      if (maxQty > 0 && item.quantity >= maxQty) return;
    }
    onQuantityChange(item.id, item.quantity + 1, item.unit, item.type, item.flashSale);
  };

  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (!isNaN(value) && value > 0) {
      onQuantityChange(item.id, value, item.unit, item.type, item.flashSale);
    }
  };

  const lineTotal =
    item.type === 'weight' ? item.price * (item.weight || 0) : item.price * item.quantity;

  const origPrice = item.flashSale?.isFlashSale
    ? item.flashSale.originalPrice
    : item.originalPrice > item.price
      ? item.originalPrice
      : null;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-b border-stone-200/70 dark:border-white/10 last:border-b-0">
      {/* Thumbnail + Info */}
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        <Link
          to={`/productdetail/${item.id}`}
          className="pedestal-3d w-18 h-18 rounded-2xl p-1.5 shrink-0 flex items-center justify-center overflow-hidden"
        >
          <img
            src={optimizeImageUrl(item.image, 200)}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover rounded-xl"
          />
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            {item.flashSale?.isFlashSale && (
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-orange-600 text-white text-[10px] font-extrabold">
                <Zap size={10} className="fill-current" />-{item.flashSale.discountPercentage}%
              </span>
            )}
            <Link
              to={`/productdetail/${item.id}`}
              className="text-sm sm:text-[15px] font-bold text-stone-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 line-clamp-2"
            >
              {item.name}
            </Link>
          </div>

          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
              {item.price.toLocaleString('vi-VN')}₫
            </span>
            {origPrice && (
              <span className="text-xs text-stone-400 line-through">
                {origPrice.toLocaleString('vi-VN')}₫
              </span>
            )}
            {item.unit && (
              <span className="text-xs text-stone-500 dark:text-stone-400">/ {item.unit}</span>
            )}
          </div>
        </div>
      </div>

      {/* Tactile Stepper + Line Price + Remove */}
      <div className="flex items-center justify-between sm:justify-end gap-4 pl-[86px] sm:pl-0">
        {item.type === 'weight' ? (
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-xl bg-[#F3F2EC] dark:bg-white/8 border border-stone-200 dark:border-white/10">
            <input
              type="number"
              min={0.1}
              step={0.1}
              value={item.weight || 1}
              onChange={handleWeightChange}
              className="w-16 text-center text-xs font-extrabold bg-white dark:bg-stone-800 rounded-lg py-1 border border-stone-200 dark:border-white/10"
            />
            <span className="text-xs font-semibold text-stone-500 pr-1">{item.unit || 'kg'}</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#F3F2EC] dark:bg-white/8 border border-stone-200/80 dark:border-white/10">
            <button
              type="button"
              onClick={handleDecrease}
              className="btn-3d-white w-7 h-7 rounded-lg"
              aria-label="Giảm số lượng"
            >
              <Minus size={13} />
            </button>
            <span className="min-w-[28px] text-center text-xs font-extrabold text-stone-900 dark:text-white">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={handleIncrease}
              className="btn-3d-white w-7 h-7 rounded-lg"
              aria-label="Tăng số lượng"
            >
              <Plus size={13} />
            </button>
          </div>
        )}

        <div className="min-w-[88px] text-right font-extrabold text-sm sm:text-base text-stone-900 dark:text-white">
          {lineTotal.toLocaleString('vi-VN')}₫
        </div>

        <button
          type="button"
          onClick={() => onRemove(item.id, item.unit, item.type, item.flashSale)}
          className="w-8 h-8 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 flex items-center justify-center transition-colors cursor-pointer"
          title="Xóa khỏi giỏ"
          aria-label="Xóa sản phẩm"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
