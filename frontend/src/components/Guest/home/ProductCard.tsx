import React, { useRef, memo, useCallback, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Plus, Minus, Star, Zap } from 'lucide-react';
import { useWishlistStore } from '../../../stores/useWishlistStore';
import { useUserStore } from '../../../stores/useUserStore';
import { useFlashSaleStore } from '../../../stores/useFlashSaleStore';
import { useCartStore } from '../../../stores/useCartStore';
import { useAddToCartAnimation } from '../../../hooks/useAddToCartAnimation';
import { useNewToastStore } from '../../../stores/useNewToastStore';
import { optimizeImageUrl } from '../../../utils/imageOptimizer';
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
      <div className="group card-3d card-3d-hover p-3 sm:p-3.5 flex flex-col h-full relative select-none bg-white dark:bg-[#22251C]">
        {/* Warm Sand Studio Pedestal */}
        <div className="pedestal-3d pedestal-shadow relative aspect-square w-full overflow-hidden p-2.5 flex items-center justify-center">
          <div className="absolute top-2.5 left-2.5 z-20 flex flex-col gap-1.5">
            {priceInfo.isFlashSale && priceInfo.discountPercentage > 0 ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#DC8458] border border-[#252721] text-white text-[11px] font-extrabold shadow-[0_2px_0_#252721]">
                <Zap size={11} className="fill-current" />
                <span>-{priceInfo.discountPercentage}%</span>
              </span>
            ) : showSaleBadge && priceInfo.discountPercentage > 0 ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-[#DC6035] border border-[#252721] text-white text-[11px] font-extrabold shadow-[0_2px_0_#252721]">
                -{priceInfo.discountPercentage}%
              </span>
            ) : showHotBadge || (product as any).isFeatured ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-[#A7BF5E] border border-[#252721] text-[#252721] text-[10px] font-extrabold uppercase tracking-wider shadow-[0_2px_0_#252721]">
                Tuyển chọn
              </span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={handleWishlistToggle}
            aria-label={wished ? 'Bỏ yêu thích' : 'Yêu thích'}
            className={`absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer border ${
              wished
                ? 'bg-[#DC6035] border-[#252721] text-white'
                : 'bg-white/90 dark:bg-[#22251C]/90 border-[#252721]/15 text-[#6D6E62] hover:text-[#DC6035]'
            }`}
          >
            <Heart size={15} className={wished ? 'fill-current' : ''} />
          </button>

          <Link
            to={`/productdetail/${productIdStr}`}
            className="w-full h-full flex items-center justify-center overflow-hidden rounded-xl"
          >
            {product.image ? (
              <img
                ref={imgRef}
                src={optimizeImageUrl(product.image, 400)}
                alt={product.name}
                width={320}
                height={320}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover rounded-xl transition-transform duration-300 ease-out group-hover:scale-[1.06]"
              />
            ) : (
              <div className="w-full h-full rounded-xl bg-[#EFE5C8]" />
            )}
          </Link>
        </div>

        {/* Info Body */}
        <div className="pt-3 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#6D6E62] dark:text-stone-400">
            <span className="truncate">{product.category || 'Thực phẩm tươi'}</span>
            {ratingVal > 0 ? (
              <span className="inline-flex items-center gap-1 text-[#252721] dark:text-stone-200 shrink-0">
                <Star size={11} className="text-[#E6A823] fill-[#E6A823]" />
                <span>{ratingVal.toFixed(1)}</span>
              </span>
            ) : (
              <span className="text-[#1F5C3A] dark:text-[#A7BF5E] shrink-0">Tươi mới</span>
            )}
          </div>

          <Link to={`/productdetail/${productIdStr}`} className="mt-1 block">
            <h3 className="text-[14px] sm:text-[15px] font-extrabold text-[#252721] dark:text-[#F7F4E8] leading-snug line-clamp-2 min-h-[40px] group-hover:text-[#1F5C3A] dark:group-hover:text-[#F4C44E] transition-colors">
              {product.name}
            </h3>
          </Link>

          {priceInfo.isFlashSale &&
            priceInfo.remainingStock !== null &&
            priceInfo.remainingStock > 0 && (
              <div className="mt-1.5">
                <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#FCE8DF] text-[#B55428]">
                  Còn {priceInfo.remainingStock} suất giá sốc
                </span>
              </div>
            )}

          {onQuantityChange && (
            <div className="flex items-center gap-2 mt-2 text-xs">
              <span className="font-bold text-[#5A5B50]">Khối lượng:</span>
              <input
                type="number"
                min={0.1}
                step={0.1}
                value={quantity}
                onChange={e => onQuantityChange(Math.max(0.1, Number(e.target.value)))}
                className="w-16 px-2 py-1 rounded-lg border border-[#D9D0B4] bg-white text-right font-bold"
              />
              <span className="text-[#6D6E62]">kg</span>
            </div>
          )}

          {/* Price & Mustard Add Button */}
          <div className="mt-auto pt-3 flex items-end justify-between gap-2">
            <div className="min-w-0">
              {priceInfo.originalPrice && (
                <div className="text-[11px] text-[#8E8F80] line-through font-medium leading-none mb-1">
                  {priceInfo.originalPrice.toLocaleString('vi-VN')}₫
                </div>
              )}
              <div className="flex items-baseline gap-1 flex-wrap">
                <span
                  className={`text-base sm:text-[17px] font-black tracking-tight leading-none ${
                    priceInfo.originalPrice
                      ? 'text-[#C85028] dark:text-[#F4A67E]'
                      : 'text-[#252721] dark:text-white'
                  }`}
                >
                  {priceInfo.currentPrice.toLocaleString('vi-VN')}₫
                </span>
                {product.unit && (
                  <span className="text-[11px] font-semibold text-[#6D6E62] dark:text-stone-400">
                    /{product.unit}
                  </span>
                )}
              </div>
            </div>

            {inCartItem ? (
              <div
                onClick={e => e.stopPropagation()}
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#252721] text-[#FDF9EE] border border-[#252721] shadow-[0_2px_0_#0d0e0b] shrink-0"
              >
                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(productIdStr, Math.max(0, (inCartItem.quantity || 1) - 1), inCartItem.unit)
                  }
                  className="w-6 h-6 rounded-md hover:bg-white/15 flex items-center justify-center cursor-pointer"
                  aria-label="Giảm số lượng"
                >
                  <Minus size={13} strokeWidth={2.5} />
                </button>
                <span className="min-w-[18px] text-center text-xs font-extrabold">
                  {inCartItem.quantity}
                </span>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-6 h-6 rounded-md bg-[#F4C44E] text-[#252721] hover:bg-[#ebb635] flex items-center justify-center cursor-pointer"
                  aria-label="Tăng số lượng"
                >
                  <Plus size={13} strokeWidth={2.5} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleAddToCart}
                className="btn-mustard px-3 py-1.5 rounded-lg text-xs shrink-0"
                aria-label={`Thêm ${product.name} vào giỏ`}
              >
                <Plus size={14} strokeWidth={2.6} />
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
