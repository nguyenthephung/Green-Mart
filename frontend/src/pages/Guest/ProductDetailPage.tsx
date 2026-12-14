import React, { useRef, useEffect, useCallback, useMemo, useState } from 'react';
import { useParams, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  RefreshCw,
  Heart,
  Plus,
  Minus,
  Star,
  Zap,
  Check,
} from 'lucide-react';
import { useProductStore } from '../../stores/useProductStore';
import { useCartStore } from '../../stores/useCartStore';
import { useWishlistStore } from '../../stores/useWishlistStore';
import { useUserStore } from '../../stores/useUserStore';
import { useNewToastStore } from '../../stores/useNewToastStore';
import ProductDetailDisplay from '../../components/Guest/productDetail/ProductDetailDisplay';
import ProductCard from '../../components/Guest/home/ProductCard';
import BannerManager from '../../components/Guest/BannerManager';
import Tilt3DCard from '../../components/ui/Tilt3DCard';
import { optimizeImageUrl } from '../../utils/imageOptimizer';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const { products, loading, fetchAll } = useProductStore();
  const addToCart = useCartStore(state => state.addToCart);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();
  const user = useUserStore(state => state.user);
  const showInfo = useNewToastStore(state => state.showInfo);
  const showSuccess = useNewToastStore(state => state.showSuccess);

  const flashSaleInfo = location.state?.flashSale || null;
  const imgRef = useRef<HTMLImageElement>(null);

  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [buyQty, setBuyQty] = useState<number>(1);

  const product = useMemo(() => {
    return products?.find((p: any) => String(p.id || p._id) === id) || null;
  }, [products, id]);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const list: string[] = [];
    if (product.image) list.push(product.image);
    if (Array.isArray(product.images)) {
      product.images.forEach((img: string) => {
        if (img && !list.includes(img)) list.push(img);
      });
    }
    return list;
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product || !products) return [];
    return products
      .filter(
        (p: any) =>
          p.status === 'active' &&
          p.category === product.category &&
          String(p.id || p._id) !== id
      )
      .slice(0, 4);
  }, [products, product, id]);

  const priceData = useMemo(() => {
    if (!product) {
      return {
        price: 0,
        originalPrice: null as number | null,
        isFlashSale: false,
        discountPct: 0,
        endTime: undefined as string | undefined,
      };
    }

    if (flashSaleInfo && flashSaleInfo.flashSalePrice) {
      const orig = flashSaleInfo.originalPrice || product.price;
      return {
        price: flashSaleInfo.flashSalePrice,
        originalPrice: orig,
        isFlashSale: true,
        discountPct:
          flashSaleInfo.discountPercentage ||
          Math.round((1 - flashSaleInfo.flashSalePrice / orig) * 100),
        endTime: flashSaleInfo.endTime,
      };
    }

    if (product.isSale && typeof product.salePrice === 'number' && product.salePrice < product.price) {
      return {
        price: product.salePrice,
        originalPrice: product.price,
        isFlashSale: false,
        discountPct: Math.round((1 - product.salePrice / product.price) * 100),
        endTime: undefined,
      };
    }

    return {
      price: product.price || 0,
      originalPrice: null,
      isFlashSale: false,
      discountPct: 0,
      endTime: undefined,
    };
  }, [product, flashSaleInfo]);

  useEffect(() => {
    if (!products || products.length === 0) {
      fetchAll();
    }
  }, [products, fetchAll]);

  useEffect(() => {
    setSelectedIndex(0);
    setBuyQty(1);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [id]);

  useEffect(() => {
    const handleRatingUpdate = (event: CustomEvent) => {
      if (event.detail?.productId === id) {
        fetchAll();
      }
    };
    window.addEventListener('productRatingUpdated', handleRatingUpdate as EventListener);
    return () => {
      window.removeEventListener('productRatingUpdated', handleRatingUpdate as EventListener);
    };
  }, [id, fetchAll]);

  const activeImage = galleryImages[selectedIndex] || product?.image || '';
  const productIdStr = String(product?.id || (product as any)?._id || '');
  const wished = Boolean(user && productIdStr && isInWishlist(productIdStr));

  const performAddToCart = useCallback(
    (goToCartAfter = false) => {
      if (!product) return;

      addToCart({
        id: productIdStr,
        name: product.name,
        price: priceData.price,
        image: product.image,
        unit: product.unit || '',
        quantity: product.type === 'weight' ? 0 : buyQty,
        type: product.type,
        weight: product.type === 'weight' ? buyQty : undefined,
        flashSale: priceData.isFlashSale
          ? {
              flashSaleId: flashSaleInfo?.flashSaleId,
              isFlashSale: true,
              originalPrice: priceData.originalPrice || product.price,
              discountPercentage: priceData.discountPct,
            }
          : undefined,
      });

      if (goToCartAfter) {
        navigate('/mycart');
        return;
      }

      showSuccess('Đã thêm vào giỏ hàng', `${buyQty} × ${product.name}`);

      if (imgRef.current) {
        const rect = imgRef.current.getBoundingClientRect();
        const cartIcon = document.getElementById('cart-fly-icon');
        if (cartIcon) {
          const cartRect = cartIcon.getBoundingClientRect();
          const flyingEl = document.createElement('div');
          flyingEl.className = 'flying-item';
          flyingEl.style.left = `${rect.left + rect.width / 2}px`;
          flyingEl.style.top = `${rect.top + rect.height / 2}px`;
          flyingEl.style.transform = 'translate(-50%, -50%)';
          flyingEl.innerHTML = `<div style="background:#fff;border-radius:14px;box-shadow:0 12px 24px rgba(0,0,0,0.2);padding:4px;border:2px solid #16a34a;"><img src="${product.image}" alt="" style="width:44px;height:44px;object-fit:cover;border-radius:10px;" /></div>`;
          document.body.appendChild(flyingEl);
          requestAnimationFrame(() => {
            flyingEl.style.left = `${cartRect.left + cartRect.width / 2}px`;
            flyingEl.style.top = `${cartRect.top + cartRect.height / 2}px`;
            flyingEl.style.transform = 'translate(-50%, -50%) scale(0.25)';
            flyingEl.style.opacity = '0';
          });
          setTimeout(() => flyingEl.remove(), 750);
        }
      }
    },
    [product, productIdStr, priceData, buyQty, flashSaleInfo, addToCart, navigate, showSuccess]
  );

  const handleToggleWishlist = async () => {
    if (!product) return;
    if (!user) {
      showInfo('Đăng nhập tài khoản', 'Vui lòng đăng nhập để lưu sản phẩm yêu thích.');
      navigate('/login');
      return;
    }
    if (wished) {
      await removeFromWishlist(productIdStr);
    } else {
      await addToWishlist({
        id: productIdStr,
        name: product.name,
        price: priceData.price,
        originalPrice: priceData.originalPrice ?? undefined,
        discount: priceData.discountPct || undefined,
        image: product.image,
        category: product.category,
        inStock: true,
      });
    }
  };

  const handleAddRelated = useCallback(
    (item: any) => {
      const itemId = String(item._id || item.id);
      const itemPrice =
        item.isSale && typeof item.salePrice === 'number' ? item.salePrice : item.price;
      addToCart({
        id: itemId,
        name: item.name,
        price: itemPrice,
        image: item.image,
        quantity: item.type === 'weight' ? 0 : 1,
        weight: item.type === 'weight' ? 1 : undefined,
        unit: item.unit || '',
        type: item.type,
      });
    },
    [addToCart]
  );

  if (loading && !product) {
    return (
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-pulse">
          <div className="lg:col-span-6 aspect-square rounded-3xl bg-stone-200/70 dark:bg-white/8" />
          <div className="lg:col-span-6 space-y-4">
            <div className="h-6 bg-stone-200/70 dark:bg-white/8 rounded w-1/3" />
            <div className="h-10 bg-stone-200/70 dark:bg-white/8 rounded w-4/5" />
            <div className="h-24 bg-stone-200/70 dark:bg-white/8 rounded-2xl" />
            <div className="h-14 bg-stone-200/70 dark:bg-white/8 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="card-3d p-8 text-center space-y-4">
          <h2 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white">
            Không tìm thấy sản phẩm
          </h2>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Sản phẩm này hiện không tồn tại hoặc đã ngừng kinh doanh.
          </p>
          <button
            onClick={() => navigate('/category')}
            className="btn-3d-green px-6 py-3 rounded-2xl text-sm"
          >
            Quay lại kệ hàng
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF9EE] dark:bg-[#171913]">
      <BannerManager page="product" categoryId={product?.category} />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 lg:py-9">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-stone-500 dark:text-stone-400 mb-6 overflow-x-auto whitespace-nowrap">
          <Link to="/home" className="hover:text-emerald-700 dark:hover:text-emerald-400">
            Trang chủ
          </Link>
          <span>/</span>
          {product.category && (
            <>
              <Link
                to={`/category/${encodeURIComponent(product.category)}`}
                className="hover:text-emerald-700 dark:hover:text-emerald-400"
              >
                {product.category}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-stone-800 dark:text-stone-200 truncate max-w-xs">
            {product.name}
          </span>
        </nav>

        {/* Main 12-Column 3D Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start mb-14">
          {/* Left 6 Columns: 3D Interactive Studio Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <Tilt3DCard maxTilt={4} scale={1.005} className="card-3d p-4 sm:p-6">
              <div className="pedestal-3d pedestal-shadow relative aspect-square max-h-[460px] w-full flex items-center justify-center p-4 overflow-hidden">
                {priceData.discountPct > 0 && (
                  <span className="absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-rose-600 text-white text-xs font-extrabold shadow-[0_2px_0_#9f1239]">
                    {priceData.isFlashSale && <Zap size={13} className="fill-current" />}
                    <span>Tiết kiệm {priceData.discountPct}%</span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleToggleWishlist}
                  className={`absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
                    wished
                      ? 'bg-rose-500 text-white shadow-[0_3px_0_#be123c]'
                      : 'bg-white/90 dark:bg-stone-900/80 text-stone-500 hover:text-rose-500 border border-stone-200 dark:border-white/10'
                  }`}
                  aria-label="Yêu thích"
                >
                  <Heart size={18} className={wished ? 'fill-current' : ''} />
                </button>

                <img
                  ref={imgRef}
                  src={optimizeImageUrl(activeImage, 900)}
                  alt={product.name}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-contain rounded-2xl transition-transform duration-300"
                />

                {galleryImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + galleryImages.length) % galleryImages.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 btn-3d-white w-9 h-9 rounded-xl"
                      aria-label="Ảnh trước"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % galleryImages.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 btn-3d-white w-9 h-9 rounded-xl"
                      aria-label="Ảnh tiếp"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}
              </div>
            </Tilt3DCard>

            {/* Thumbnails Strip */}
            {galleryImages.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`relative w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 p-1 transition-all cursor-pointer ${
                      selectedIndex === idx
                        ? 'bg-white dark:bg-stone-800 ring-2 ring-emerald-600 shadow-md -translate-y-0.5'
                        : 'bg-white/70 dark:bg-white/5 border border-stone-200 dark:border-white/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={optimizeImageUrl(img, 180)}
                      alt={`${product.name} ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right 6 Columns: Retail Purchase Panel */}
          <div className="lg:col-span-6 card-3d p-6 sm:p-8 space-y-6">
            {/* Brand + Stock Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {(product as any).brand && (
                  <span className="px-3 py-1 rounded-lg bg-[#0F3D2E] text-emerald-200 text-xs font-extrabold uppercase tracking-wider">
                    {(product as any).brand}
                  </span>
                )}
                {product.category && (
                  <Link
                    to={`/category/${encodeURIComponent(product.category)}`}
                    className="px-3 py-1 rounded-lg bg-stone-100 dark:bg-white/8 text-stone-700 dark:text-stone-300 text-xs font-bold hover:text-emerald-700"
                  >
                    {product.category}
                  </Link>
                )}
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
                <Check size={13} strokeWidth={2.6} />
                <span>Còn hàng tươi mới</span>
              </span>
            </div>

            {/* Title & Rating */}
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mt-3 text-xs font-semibold text-stone-500 dark:text-stone-400">
                <div className="inline-flex items-center gap-1 text-stone-800 dark:text-stone-200">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span className="font-extrabold">
                    {product.averageRating ? Number(product.averageRating).toFixed(1) : '5.0'}
                  </span>
                  <span>({product.totalRatings || 1} đánh giá)</span>
                </div>
                {product.unit && (
                  <>
                    <span>•</span>
                    <span>Quy cách: {product.unit}</span>
                  </>
                )}
              </div>
            </div>

            {/* Flash Sale Alert Banner */}
            {priceData.isFlashSale && priceData.endTime && (
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-orange-600 to-rose-600 text-white flex flex-wrap items-center justify-between gap-2 shadow-[0_3px_0_#9f1239]">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider">
                  <Zap size={15} className="fill-current" />
                  <span>Flash Deal Giờ Vàng</span>
                </span>
                <span className="text-xs font-semibold text-white/90">
                  Kết thúc: {new Date(priceData.endTime).toLocaleString('vi-VN')}
                </span>
              </div>
            )}

            {/* 3D Recessed Price Well */}
            <div className="pedestal-3d p-5 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="font-display text-3xl sm:text-4xl font-black text-[#1F5C3A] dark:text-[#A7BF5E]">
                    {priceData.price.toLocaleString('vi-VN')}₫
                  </span>
                  {product.unit && (
                    <span className="text-sm font-semibold text-stone-500 dark:text-stone-400">
                      / {product.unit}
                    </span>
                  )}
                  {priceData.originalPrice && (
                    <span className="text-base text-stone-400 line-through font-medium">
                      {priceData.originalPrice.toLocaleString('vi-VN')}₫
                    </span>
                  )}
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1.5">
                  Giá đã bao gồm VAT • Đóng gói chuẩn vệ sinh an toàn thực phẩm
                </p>
              </div>
            </div>

            {/* Editorial Summary */}
            <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              {product.description && product.description.trim().length > 0
                ? product.description
                : 'Sản phẩm được tuyển chọn từ nguồn nguyên liệu tươi sạch đạt chuẩn kiểm định, bảo quản xuyên suốt ở nhiệt độ tiêu chuẩn giúp giữ trọn hương vị tự nhiên và dinh dưỡng cho bữa ăn gia đình.'}
            </p>

            {/* Quantity Stepper + Tactile 3D Purchase Actions */}
            <div className="space-y-4 pt-1">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Số lượng
                </span>
                <div className="inline-flex items-center gap-2 p-1 rounded-2xl bg-[#F2F1EB] dark:bg-white/8 border border-stone-200 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setBuyQty(q => Math.max(1, q - 1))}
                    className="btn-3d-white w-9 h-9 rounded-xl"
                    aria-label="Giảm"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="min-w-[36px] text-center text-sm font-extrabold text-stone-900 dark:text-white">
                    {buyQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setBuyQty(q => q + 1)}
                    className="btn-3d-white w-9 h-9 rounded-xl"
                    aria-label="Tăng"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => performAddToCart(false)}
                  className="btn-mustard py-3.5 px-6 rounded-xl text-sm sm:text-base"
                >
                  <ShoppingBag size={18} />
                  <span>Thêm vào giỏ hàng</span>
                </button>

                <button
                  type="button"
                  onClick={() => performAddToCart(true)}
                  className="btn-3d-dark py-3.5 px-6 rounded-xl text-sm sm:text-base"
                >
                  <span>Mua ngay</span>
                </button>
              </div>
            </div>

            {/* 3-Tile Service Guarantees */}
            <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-stone-200/70 dark:border-white/10">
              <div className="p-3 rounded-2xl bg-[#F6F5F0] dark:bg-white/5 text-center space-y-1">
                <Clock size={18} className="mx-auto text-emerald-600" />
                <div className="text-xs font-bold text-stone-800 dark:text-stone-200">Giao 2H</div>
                <div className="text-[11px] text-stone-500">Đúng khung giờ</div>
              </div>
              <div className="p-3 rounded-2xl bg-[#F6F5F0] dark:bg-white/5 text-center space-y-1">
                <ShieldCheck size={18} className="mx-auto text-emerald-600" />
                <div className="text-xs font-bold text-stone-800 dark:text-stone-200">
                  Chuẩn sạch
                </div>
                <div className="text-[11px] text-stone-500">Rõ nguồn gốc</div>
              </div>
              <div className="p-3 rounded-2xl bg-[#F6F5F0] dark:bg-white/5 text-center space-y-1">
                <RefreshCw size={18} className="mx-auto text-emerald-600" />
                <div className="text-xs font-bold text-stone-800 dark:text-stone-200">
                  Đổi trả 7 ngày
                </div>
                <div className="text-[11px] text-stone-500">Hoàn tiền 100%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Description, Specs & Customer Reviews */}
        <ProductDetailDisplay product={product} className="mb-14" />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
                  Gợi ý mua kèm
                </span>
                <h2 className="font-display text-2xl font-extrabold text-stone-900 dark:text-white mt-1">
                  Sản phẩm cùng quầy hàng
                </h2>
              </div>
              {product.category && (
                <Link
                  to={`/category/${encodeURIComponent(product.category)}`}
                  className="btn-3d-white px-4 py-2 rounded-xl text-xs"
                >
                  Xem thêm
                </Link>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {relatedProducts.map((item: any) => (
                <ProductCard
                  key={String(item._id || item.id)}
                  product={{
                    ...item,
                    id: item.id || item._id,
                  }}
                  onAddToCart={() => handleAddRelated(item)}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default React.memo(ProductDetailPage);
