import { useCartStore } from '../../stores/useCartStore';
import { useUserStore } from '../../stores/useUserStore';
import { useEffect, useState } from 'react';
import CartSummary from '../../components/Guest/cart/CartSummary';
import MarketInfo from '../../components/Guest/cart/MarketInfo';
import SmartRecommendations from '../../components/Guest/cart/SmartRecommendations';
import OptimizedCartList from '../../components/Guest/cart/OptimizedCartList';
import { useProductStore } from '../../stores/useProductStore';
import type { CartItem } from '../../types/CartItem';
import { useNavigate } from 'react-router-dom';
import EmptyCart from '../../components/Guest/cart/EmptyCart';
import { districts } from '../../data/Guest/hcm_districts_sample';
import haversine from 'haversine-distance';
import { useVoucherStore } from '../../stores/useVoucherStore';
import ShopeeVoucherModal from '../../components/Guest/cart/CartVoucherModal';
import GuestVoucherModal from '../../components/Guest/cart/GuestVoucherModal';
import BannerManager from '../../components/Guest/BannerManager';

// Extend AddressInfo locally to match actual usage
type AddressInfo = {
  address: string;
  district?: string;
  ward?: string;
  wardName?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  isSelected?: boolean;
  fullName?: string;
  phone?: string;
};

// Tạm thời comment error handling trong quá trình phát triển
// import { useCartErrorHandling } from '../../components/Error/ErrorHandling';

export default function CartPage() {
  const cart = useCartStore(state => state.items) as CartItem[];
  const loading = useCartStore(state => state.loading);
  const fetchCart = useCartStore(state => state.fetchCart);
  const products = useProductStore(state => state.products) as any[];
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const removeFromCart = useCartStore(state => state.removeFromCart);
  const addresses = useUserStore(state => state.addresses as AddressInfo[]);
  const voucher = useUserStore(state => state.voucher);
  const setVoucher = useUserStore(state => state.setVoucher);
  const vouchers = useVoucherStore(state => state.vouchers);
  const fetchVouchers = useVoucherStore(state => state.fetchVouchers);
  const user = useUserStore(state => state.user);

  const navigate = useNavigate();
  const [showVoucherModal, setShowVoucherModal] = useState(false);
  const [showGuestVoucherModal, setShowGuestVoucherModal] = useState(false);

  // Function to handle voucher modal display
  const handleShowVoucherModal = () => {
    if (!user) {
      setShowGuestVoucherModal(true);
    } else {
      setShowVoucherModal(true);
    }
  };

  // Filter valid vouchers that user owns and are not expired
  const availableVouchers = vouchers.filter(v => {
    // Check if voucher is active and not expired
    const isActive = v.isActive === true;
    const notExpired = new Date(v.expired) >= new Date();
    const notFullyUsed = !v.maxUsage || v.currentUsage < v.maxUsage;

    // Check if user owns this voucher
    const userOwnsVoucher = user?.vouchers && user.vouchers[v._id] && user.vouchers[v._id] > 0;

    return isActive && notExpired && notFullyUsed && userOwnsVoucher;
  });

  // Cuộn lên đầu trang khi component được mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    fetchCart(true); // Luôn lấy dữ liệu mới nhất từ backend
    fetchVouchers();
  }, [fetchCart, fetchVouchers]);

  // Clear voucher when user becomes guest (not authenticated)
  useEffect(() => {
    if (!user && voucher) {
      setVoucher(null);
    }
  }, [user, voucher, setVoucher]);

  // Clear addresses when user becomes guest (handled by store)

  // Lấy địa chỉ đang chọn
  const selectedAddress = addresses.find(a => a.isSelected) || addresses[0];

  // Hàm lấy lat/lng từ address
  function getLatLngFromAddress(address: any) {
    if (!address) return null;
    const district = districts.find(d => d.name === address.district);
    const ward = district?.wards.find(w => w.name === address.ward);
    if (ward) {
      return { latitude: ward.latitude, longitude: ward.longitude };
    }
    return null;
  }
  // Hàm tính phí ship
  function calculateShippingFee(userCoords: { latitude: number; longitude: number } | null) {
    const STORE_LOCATION = { latitude: 10.754027, longitude: 106.663874 };
    if (!userCoords) return 0;
    const distance = haversine(userCoords, STORE_LOCATION) / 1000; // km
    if (distance <= 3) return 15000;
    if (distance <= 7) return 25000;
    return 35000;
  }
  let dynamicDeliveryFee = 0;
  if (selectedAddress) {
    const coords = getLatLngFromAddress(selectedAddress);
    if (coords) dynamicDeliveryFee = calculateShippingFee(coords);
  }

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

  // DEBUG LOG: log mỗi khi cart thay đổi
  // useEffect(() => {
  //   // Debug: log cart context
  // }, [cart]);

  // Map cart context sang CartList type
  const cartListItems = cart.map(item => {
    // Lấy id đúng: ưu tiên productId nếu có, fallback sang id
    const id = String(item.productId || item.id);
    const product = products.find(p => String(p.id) === id);
    let priceNumber = item.price;
    let originalPrice = item.price;
    let category = '';
    // Flash sale ưu tiên cao nhất
    if (item.flashSale?.isFlashSale) {
      priceNumber = item.price;
      originalPrice = item.flashSale.originalPrice || item.price;
      if (product && typeof product.category === 'string') category = product.category;
    } else if (product) {
      // Nếu là sale thường (isSale=true, salePrice < price)
      if (
        product.isSale &&
        typeof product.salePrice === 'number' &&
        product.salePrice < product.price
      ) {
        priceNumber = product.salePrice;
        originalPrice = product.price;
      } else if (Array.isArray(product.units)) {
        const mainUnit = product.units.find((u: any) => u.type === item.unit) || product.units[0];
        priceNumber = mainUnit.price;
        originalPrice = mainUnit.price;
      } else if (typeof product.price === 'number') {
        priceNumber = product.price;
        originalPrice = product.price;
      }
      if (typeof product.category === 'string') category = product.category;
    }
    return {
      ...item,
      id,
      unit: item.unit || '',
      type: item.type,
      price: priceNumber,
      originalPrice,
      category,
    };
  });

  // DEBUG: Log all cartListItems and their id/unit/type values

  const subtotal = cartListItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Tính giảm giá voucher với kiểm tra onlyOn (loại bỏ dấu tiếng Việt, trim, lowercase)
  function normalizeString(str: string) {
    return str
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }
  let voucherDiscount = 0;
  let voucherApplicable = true;
  if (
    voucher &&
    voucher.onlyOn &&
    typeof voucher.onlyOn === 'string' &&
    voucher.onlyOn.trim() !== ''
  ) {
    const onlyOn = normalizeString(voucher.onlyOn);
    voucherApplicable = cartListItems.some(item => {
      if (
        item.category &&
        typeof item.category === 'string' &&
        normalizeString(item.category) === onlyOn
      )
        return true;
      if (item.name && typeof item.name === 'string' && normalizeString(item.name) === onlyOn)
        return true;
      return false;
    });
  }
  if (voucher && subtotal >= voucher.minOrder && voucherApplicable) {
    if (voucher.discountType === 'percent') {
      voucherDiscount = Math.round((subtotal * voucher.discountValue) / 100);
      // Không cho giảm quá tổng tiền hàng
      if (voucherDiscount > subtotal) voucherDiscount = subtotal;
    } else {
      // discountValue là số tiền giảm, nhưng không vượt quá subtotal
      voucherDiscount = Math.min(voucher.discountValue, subtotal);
    }
  }

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 rounded-full border-3 border-emerald-600 border-t-transparent animate-spin" />
          <span className="text-stone-600 dark:text-stone-300 font-semibold text-sm">
            Đang đồng bộ giỏ hàng...
          </span>
        </div>
      </div>
    );
  }
  if (cart.length === 0) {
    return <EmptyCart />;
  }

  return (
    <>
      <BannerManager page="cart" />

      <div className="min-h-screen">
        {/* Clean Page Header */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
              Giỏ đi chợ hôm nay
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white mt-1">
              Giỏ hàng của bạn ({cart.length})
            </h1>
          </div>
          <button
            onClick={() => navigate('/category')}
            className="btn-3d-white px-4 py-2 rounded-xl text-xs sm:text-sm"
          >
            + Chọn thêm thực phẩm
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left 8 Columns: Store Hub, Cart Items & Impulse Add-ons */}
          <div className="lg:col-span-8 space-y-5">
            <MarketInfo />
            <OptimizedCartList
              items={cartListItems}
              onQuantityChange={(id, value, unit, type) => {
                const item = cart.find(
                  cartItem =>
                    String(cartItem.id) === String(id) &&
                    cartItem.unit === unit &&
                    cartItem.type === type
                );
                updateQuantity(String(id), value, unit, type, item?.flashSale);
              }}
              onRemove={(id, unit, type) => {
                if (!id || id === 'undefined') return;
                const item = cart.find(
                  cartItem =>
                    String(cartItem.id) === String(id) &&
                    cartItem.unit === unit &&
                    cartItem.type === type
                );
                removeFromCart(String(id), unit, type, item?.flashSale);
              }}
            />
            <SmartRecommendations maxItems={4} />
          </div>

          {/* Right 4 Columns: Sticky Receipt & 3D Checkout Action */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <CartSummary
              itemsTotal={subtotal}
              deliveryFee={dynamicDeliveryFee}
              voucherDiscount={voucherDiscount}
              voucher={voucher}
              onRemoveVoucher={() => setVoucher(null)}
              onShowVoucherModal={handleShowVoucherModal}
              address={
                user && selectedAddress
                  ? {
                      district: selectedAddress.district || '',
                      ward: selectedAddress.wardName || selectedAddress.ward || '',
                      fullName: selectedAddress.fullName,
                      phone: typeof selectedAddress.phone === 'string' ? selectedAddress.phone : '',
                    }
                  : undefined
              }
            />

            {user ? (
              <button
                className="btn-3d-green w-full py-4 px-6 rounded-2xl text-base"
                disabled={cart.length === 0}
                onClick={async () => {
                  await fetchCart(true);
                  navigate('/checkout');
                }}
              >
                <span>Tiến hành thanh toán</span>
                <span className="px-2.5 py-0.5 rounded-lg bg-black/15 text-sm font-extrabold">
                  {Math.max(0, subtotal - voucherDiscount).toLocaleString('vi-VN')}₫
                </span>
              </button>
            ) : (
              <div className="space-y-3">
                <button
                  className="btn-3d-green w-full py-4 px-6 rounded-2xl text-base"
                  disabled={cart.length === 0}
                  onClick={() => navigate('/guest-checkout')}
                >
                  <span>Đặt nhanh không cần tài khoản</span>
                </button>

                <button
                  onClick={() => navigate('/login')}
                  className="btn-3d-white w-full py-3 px-5 rounded-2xl text-xs sm:text-sm"
                >
                  Đăng nhập để áp dụng Voucher ưu đãi
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Voucher Modals */}
        {user ? (
          <ShopeeVoucherModal
            open={showVoucherModal}
            vouchers={availableVouchers}
            selectedVoucher={voucher}
            onSelect={v => {
              if (!v) {
                setVoucher(null);
                setShowVoucherModal(false);
                return;
              }
              const { id, ...rest } = v as any;
              setVoucher({
                ...rest,
                createdAt: (v as any).createdAt || '',
                updatedAt: (v as any).updatedAt || '',
                currentUsage: (v as any).currentUsage || 0,
                isActive: (v as any).isActive ?? true,
              });
              setShowVoucherModal(false);
            }}
            onClose={() => setShowVoucherModal(false)}
          />
        ) : (
          <GuestVoucherModal
            open={showGuestVoucherModal}
            onClose={() => setShowGuestVoucherModal(false)}
          />
        )}
      </div>
    </>
  );
}
