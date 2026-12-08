import React, { useRef, memo, useCallback, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Plus, Minus, Star, Zap } from 'lucide-react';
import { useWishlistStore } from '../../../stores/useWishlistStore';
import { useUserStore } from '../../../stores/useUserStore';
import { useFlashSaleStore } from '../../../stores/useFlashSaleStore';
import { useCartStore } from '../../../stores/useCartStore';
import { useAddToCartAnimation } from '../../../hooks/useAddToCartAnimation';
import { useNewToastStore } from '../../../stores/useNewToastStore';
import type { Product } from '../../../types/Product';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, e?: React.MouseEvent) => void;
  showSaleBadge?: boolean;
  showHotBadge?: boolean;
  quantity?: number;
  onQuantityChange?: (value: number) => void;
  imageHeight?: string;
}

const ProductCard: React.FC<ProductCardProps> = memo(
  ({
    product,
    onAddToCart,
    showSaleBadge = true,
    showHotBadge = false,
    quantity = 1,
    onQuantityChange,
  }) => {
    const imgRef = useRef<HTMLImageElement>(null);
    const navigate = useNavigate();
    const { triggerAnimation } = useAddToCartAnimation();
    const showInfo = useNewToastStore(state => state.showInfo);

    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();
    const user = useUserStore(state => state.user);
    const { getFlashSaleForProduct } = useFlashSaleStore();

    const cartItems = useCartStore(state => state.items);
    const updateQuantity = useCartStore(state => state.updateQuantity);

    const productIdStr = String((product as any)._id || product.id || '');

    const inCartItem = useMemo(() => {
      if (!productIdStr || product.type === 'weight') return null;
      return (
        cartItems.find(item => String((item as any).productId || item.id) === productIdStr) || null
      );
    }, [cartItems, productIdStr, product.type]);

    const flashSaleInfo = useMemo(() => {
      if (!productIdStr) return null;
      return getFlashSaleForProduct(productIdStr);
    }, [productIdStr, getFlashSaleForProduct]);

    const priceInfo = useMemo(() => {
      if (flashSaleInfo) {
        const { product: flashProduct } = flashSaleInfo;
        return {
          currentPrice: flashProduct.flashSalePrice,
          originalPrice: flashProduct.originalPrice,
          isFlashSale: true,
          discountPercentage: flashProduct.discountPercentage,
          remainingStock: flashProduct.quantity - flashProduct.sold,
        };
      } else if (product.isSale && product.salePrice && product.salePrice < product.price) {
        return {
          currentPrice: product.salePrice,
          originalPrice: product.price,
          isFlashSale: false,
          discountPercentage: Math.round((1 - product.salePrice / product.price) * 100),
          remainingStock: null,
        };
      }
      return {
        currentPrice: product.price || 0,
        originalPrice: null,
        isFlashSale: false,
        discountPercentage: 0,
        remainingStock: null,
      };
    }, [product, flashSaleInfo]);

    const handleAddToCart = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();

        const productToAdd = {
          ...product,
          id: productIdStr,
          price: priceInfo.currentPrice,
          flashSale: flashSaleInfo
            ? {
                flashSaleId: flashSaleInfo.flashSale._id,
                isFlashSale: true,
                originalPrice: priceInfo.originalPrice!,
                discountPercentage: priceInfo.discountPercentage,
              }
            : undefined,
        };

        if (imgRef.current) {
          triggerAnimation({
            sourceElement: imgRef.current,
            onComplete: () => {
              onAddToCart(productToAdd as any, e);
            },
          });
        } else {
          onAddToCart(productToAdd as any, e);
        }
      },
      [product, productIdStr, onAddToCart, triggerAnimation, priceInfo, flashSaleInfo]
    );

    const handleWishlistToggle = useCallback(
      async (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();

        if (!user) {
          showInfo('Đăng nhập tài khoản', 'Vui lòng đăng nhập để lưu sản phẩm yêu thích.');
          navigate('/login');
          return;
        }

        try {
          if (productIdStr && isInWishlist(productIdStr)) {
            await removeFromWishlist(productIdStr);
          } else if (productIdStr) {
            await addToWishlist({
              id: productIdStr,
              name: product.name,
              price: priceInfo.currentPrice,
              originalPrice: priceInfo.originalPrice ?? undefined,
              discount: priceInfo.originalPrice ? priceInfo.discountPercentage : undefined,
              image: product.image,
              category: product.category,
              inStock: true,
            });
          }
        } catch (error) {
          console.error('Error toggling wishlist:', error);
        }
      },
      [user, isInWishlist, removeFromWishlist, addToWishlist, product, productIdStr, priceInfo, showInfo, navigate]
    );

    const wished = Boolean(user && productIdStr && isInWishlist(productIdStr));
    const ratingVal = Number(product.averageRating || 0);

    return (
      <div className="group card-3d card-3d-hover p-3 sm:p-3.5 flex flex-col h-full relative select-none">
        {/* Top 3D Recessed Studio Pedestal */}
        <div className="pedestal-3d pedestal-shadow relative aspect-square w-full overflow-hidden p-2.5 flex items-center justify-center">
          {/* Discount / Status Badges */}
          <div className="absolute top-2.5 left-2.5 z-20 flex flex-col gap-1.5">
            {priceInfo.isFlashSale && priceInfo.discountPercentage > 0 ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-600 text-white text-[11px] font-extrabold shadow-[0_2px_0_#9a3412]">
                <Zap size={11} className="fill-current" />
                <span>-{priceInfo.discountPercentage}%</span>
              </span>
            ) : showSaleBadge && priceInfo.discountPercentage > 0 ? (
              <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-extrabold shadow-[0_2px_0_#9f1239]">
                -{priceInfo.discountPercentage}%
              </span>
            ) : showHotBadge || (product as any).isFeatured ? (
              <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#0F3D2E] text-emerald-200 text-[10px] font-extrabold uppercase tracking-wider shadow-[0_2px_0_#071f17]">
                Tuyển chọn
              </span>
            ) : null}
          </div>

          {/* Tactile Wishlist Button */}
          <button
            type="button"
            onClick={handleWishlistToggle}
            aria-label={wished ? 'Bỏ yêu thích' : 'Yêu thích'}
            className={`absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
              wished
                ? 'bg-rose-500 text-white shadow-[0_2px_0_#be123c]'
                : 'bg-white/90 dark:bg-stone-900/80 text-stone-400 hover:text-rose-500 border border-stone-200/70 dark:border-white/10 shadow-xs'
            }`}
          >
            <Heart size={15} className={wished ? 'fill-current' : ''} />
          </button>

          {/* Product Studio Photo */}
          <Link
            to={`/productdetail/${productIdStr}`}
            className="w-full h-full flex items-center justify-center overflow-hidden rounded-xl"
          >
            {product.image ? (
              <img
                ref={imgRef}
                src={product.image}
                alt={product.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-xl transition-transform duration-300 ease-out group-hover:scale-[1.06] group-hover:-translate-y-0.5"
              />
            ) : (
              <div className="w-full h-full rounded-xl bg-stone-200/60 dark:bg-white/5" />
            )}
          </Link>
        </div>

        {/* Product Info */}
        <div className="pt-3 flex-1 flex flex-col">
          {/* Micro Metadata Row */}
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-stone-500 dark:text-stone-400">
            <span className="truncate">{product.category || 'Thực phẩm tươi'}</span>
            {ratingVal > 0 ? (
              <span className="inline-flex items-center gap-1 text-stone-700 dark:text-stone-200 shrink-0">
                <Star size={11} className="text-amber-400 fill-amber-400" />
                <span>{ratingVal.toFixed(1)}</span>
              </span>
            ) : (
              <span className="text-emerald-700 dark:text-emerald-400 shrink-0">Tươi mới</span>
            )}
          </div>

          {/* Product Name */}
          <Link to={`/productdetail/${productIdStr}`} className="mt-1 block">
            <h3 className="text-[14px] sm:text-[15px] font-bold text-stone-900 dark:text-stone-100 leading-snug line-clamp-2 min-h-[40px] group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Flash Sale Remaining Stock Pill */}
          {priceInfo.isFlashSale &&
            priceInfo.remainingStock !== null &&
            priceInfo.remainingStock > 0 && (
              <div className="mt-1.5">
                <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-orange-500/12 text-orange-700 dark:text-orange-300">
                  Chỉ còn {priceInfo.remainingStock} suất giá sốc
                </span>
              </div>
            )}

          {/* Optional Weight Input */}
          {onQuantityChange && (
            <div className="flex items-center gap-2 mt-2 text-xs">
              <span className="font-semibold text-stone-600 dark:text-stone-300">Khối lượng:</span>
              <input
                type="number"
                min={0.1}
                step={0.1}
                value={quantity}
                onChange={e => onQuantityChange(Math.max(0.1, Number(e.target.value)))}
                className="w-16 px-2 py-1 rounded-lg border border-stone-300 dark:border-white/15 bg-white dark:bg-white/5 text-right font-bold"
              />
              <span className="text-stone-500">kg</span>
            </div>
          )}

          {/* Bottom Price & Tactile 3D Action Row */}
          <div className="mt-auto pt-3 flex items-end justify-between gap-2">
            <div className="min-w-0">
              {priceInfo.originalPrice && (
                <div className="text-[11px] text-stone-400 line-through font-medium leading-none mb-1">
                  {priceInfo.originalPrice.toLocaleString('vi-VN')}₫
                </div>
              )}
              <div className="flex items-baseline gap-1 flex-wrap">
                <span
                  className={`text-base sm:text-[17px] font-extrabold tracking-tight leading-none ${
                    priceInfo.originalPrice
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-stone-900 dark:text-white'
                  }`}
                >
                  {priceInfo.currentPrice.toLocaleString('vi-VN')}₫
                </span>
                {product.unit && (
                  <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                    /{product.unit}
                  </span>
                )}
              </div>
            </div>

            {/* Inline 3D Quantity Stepper if already in cart, else 3D + Thêm button */}
            {inCartItem ? (
              <div
                onClick={e => e.stopPropagation()}
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0F3D2E] text-white shadow-[0_3px_0_#071f17] shrink-0"
              >
                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(productIdStr, Math.max(0, (inCartItem.quantity || 1) - 1), inCartItem.unit)
                  }
                  className="w-6 h-6 rounded-lg hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Giảm số lượng"
                >
                  <Minus size={13} strokeWidth={2.5} />
                </button>
                <span className="min-w-[20px] text-center text-xs font-extrabold">
                  {inCartItem.quantity}
                </span>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-6 h-6 rounded-lg bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Tăng số lượng"
                >
                  <Plus size={13} strokeWidth={2.5} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleAddToCart}
                className="btn-3d-green px-3 py-2 rounded-xl text-xs shrink-0"
                aria-label={`Thêm ${product.name} vào giỏ`}
              >
                <Plus size={15} strokeWidth={2.6} />
                <span>Thêm</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
);

ProductCard.displayName = 'ProductCard';

export default ProductCard;
