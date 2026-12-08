import React, { memo, useMemo } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useFlashSaleStore } from '../../../stores/useFlashSaleStore';
import CartItemComponent from './CartItem';
import type { CartItem } from '../../../types/CartItem';

interface CartItemType extends CartItem {
  type?: 'count' | 'weight';
  weight?: number;
  category?: string;
}

interface OptimizedCartListProps {
  items: CartItemType[];
  onQuantityChange: (
    id: string | number,
    value: number,
    unit?: string,
    type?: 'count' | 'weight',
    flashSale?: any
  ) => void;
  onRemove: (
    id: string | number,
    unit?: string,
    type?: 'count' | 'weight',
    flashSale?: any
  ) => void;
}

const MemoizedCartItem = memo(CartItemComponent);

const OptimizedCartList: React.FC<OptimizedCartListProps> = memo(
  ({ items, onQuantityChange, onRemove }) => {
    const filteredItems = useMemo(() => {
      const now = Date.now();
      const getFlashSaleForProduct = useFlashSaleStore.getState().getFlashSaleForProduct;
      return items.filter(item => {
        if (item.flashSale && item.flashSale.isFlashSale) {
          const flashSaleInfo = getFlashSaleForProduct(String(item.id));
          if (flashSaleInfo?.flashSale?.endTime) {
            return Date.parse(flashSaleInfo.flashSale.endTime) > now;
          }
        }
        return true;
      });
    }, [items]);

    const total = useMemo(() => {
      return filteredItems.reduce((sum, item) => {
        return item.type === 'weight'
          ? sum + item.price * (item.weight || 0)
          : sum + item.price * item.quantity;
      }, 0);
    }, [filteredItems]);

    return (
      <div className="card-3d p-5 sm:p-6">
        <div className="flex items-center justify-between pb-4 border-b border-stone-200/80 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} className="text-emerald-600" />
            <h2 className="font-display text-lg font-extrabold text-stone-900 dark:text-white">
              Sản phẩm đã chọn ({filteredItems.length})
            </h2>
          </div>
          {filteredItems.length > 0 && (
            <span className="text-xs font-bold text-stone-500 dark:text-stone-400">
              Tạm tính: {total.toLocaleString('vi-VN')}₫
            </span>
          )}
        </div>

        <div className="divide-y divide-stone-200/60 dark:divide-white/10">
          {filteredItems.map(item => (
            <MemoizedCartItem
              key={`${item.id}-${item.unit}-${item.type}`}
              item={{
                ...item,
                id: String(item.id),
                originalPrice: (item as any).originalPrice || item.price,
              }}
              onQuantityChange={(id, value, unit, type) =>
                onQuantityChange(id, value, unit ?? item.unit, type ?? item.type, item.flashSale)
              }
              onRemove={(id, unit, type) =>
                onRemove(id, unit ?? item.unit, type ?? item.type, item.flashSale)
              }
            />
          ))}
        </div>
      </div>
    );
  }
);

OptimizedCartList.displayName = 'OptimizedCartList';

export default OptimizedCartList;
