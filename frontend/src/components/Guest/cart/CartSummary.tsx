import { Receipt, ShieldCheck, Tag, Truck, User, X, Plus } from 'lucide-react';

interface CartSummaryProps {
  itemsTotal: number;
  deliveryFee: number;
  voucherDiscount?: number;
  voucher?: { code: string; description: string } | null;
  onRemoveVoucher?: () => void;
  onShowVoucherModal?: () => void;
  address?: {
    district: string;
    ward: string;
    fullName?: string;
    phone?: string;
  };
}

const FREE_SHIP_THRESHOLD = 300000;

export default function CartSummary({
  itemsTotal,
  voucherDiscount = 0,
  voucher,
  onRemoveVoucher,
  onShowVoucherModal,
  address,
}: CartSummaryProps) {
  const isFreeShip = itemsTotal >= FREE_SHIP_THRESHOLD;
  const remainingForFreeShip = Math.max(0, FREE_SHIP_THRESHOLD - itemsTotal);
  const progressPct = Math.min(100, Math.round((itemsTotal / FREE_SHIP_THRESHOLD) * 100));
  const finalTotal = Math.max(0, itemsTotal - voucherDiscount);

  return (
    <div className="card-3d p-5 sm:p-6 space-y-5">
      <div className="flex items-center gap-2.5">
        <Receipt size={18} className="text-emerald-600" />
        <h3 className="font-display text-lg font-extrabold text-stone-900 dark:text-white">
          Tóm tắt đơn hàng
        </h3>
      </div>

      {/* 3D Free Shipping Progress Meter */}
      <div className="p-3.5 rounded-2xl bg-[#F4F3ED] dark:bg-white/6 border border-stone-200/70 dark:border-white/10 space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 text-stone-800 dark:text-stone-200">
            <Truck size={14} className="text-emerald-600 shrink-0" />
            {isFreeShip ? (
              <span className="text-emerald-700 dark:text-emerald-400">
                Đơn hàng đã được miễn phí giao hàng!
              </span>
            ) : (
              <span>
                Mua thêm{' '}
                <strong className="text-emerald-700 dark:text-emerald-400">
                  {remainingForFreeShip.toLocaleString('vi-VN')}₫
                </strong>{' '}
                để Freeship
              </span>
            )}
          </span>
          <span className="text-[11px] text-stone-500">{progressPct}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-stone-200 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Recipient Preview */}
      {address && (address.fullName || address.phone) && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/8 border border-emerald-600/15 flex items-start gap-2.5 text-xs">
          <User size={15} className="text-emerald-700 dark:text-emerald-400 mt-0.5 shrink-0" />
          <div className="min-w-0">
            <div className="font-bold text-stone-900 dark:text-white truncate">
              {address.fullName || 'Khách hàng'} {address.phone ? `• ${address.phone}` : ''}
            </div>
            <div className="text-stone-500 dark:text-stone-400 truncate mt-0.5">
              {[address.ward, address.district].filter(Boolean).join(', ')}
            </div>
          </div>
        </div>
      )}

      {/* Breakdown Rows */}
      <div className="space-y-3 text-sm">
        <div className="flex justify-between items-center text-stone-600 dark:text-stone-300">
          <span>Tạm tính</span>
          <span className="font-bold text-stone-900 dark:text-white">
            {itemsTotal.toLocaleString('vi-VN')}₫
          </span>
        </div>

        {/* Voucher Line */}
        {voucher && voucherDiscount > 0 ? (
          <div className="flex justify-between items-center p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <Tag size={14} className="text-emerald-600 shrink-0" />
              <span className="font-bold text-emerald-800 dark:text-emerald-300 truncate">
                {voucher.code}
              </span>
              <button
                type="button"
                onClick={onRemoveVoucher}
                className="p-0.5 rounded-md hover:bg-rose-500/15 text-stone-500 hover:text-rose-600 cursor-pointer"
                title="Bỏ mã giảm giá"
              >
                <X size={13} />
              </button>
            </div>
            <span className="font-extrabold text-emerald-700 dark:text-emerald-400 shrink-0">
              -{voucherDiscount.toLocaleString('vi-VN')}₫
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={onShowVoucherModal}
            className="w-full flex items-center justify-between p-3 rounded-xl border border-dashed border-stone-300 dark:border-white/15 hover:border-emerald-500 text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-emerald-700 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Tag size={14} className="text-orange-500" />
              <span>Mã ưu đãi GreenMart</span>
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
              <Plus size={13} />
              <span>Chọn mã</span>
            </span>
          </button>
        )}
      </div>

      {/* Total */}
      <div className="pt-4 border-t border-stone-200/80 dark:border-white/10 flex items-baseline justify-between">
        <span className="text-sm font-bold text-stone-700 dark:text-stone-200">Tổng thanh toán</span>
        <span className="font-display text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">
          {finalTotal.toLocaleString('vi-VN')}₫
        </span>
      </div>

      <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 pt-1">
        <ShieldCheck size={15} className="text-emerald-600 shrink-0" />
        <span>Cam kết hoàn tiền 100% nếu sản phẩm không tươi mới</span>
      </div>
    </div>
  );
}
