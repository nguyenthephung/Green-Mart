import { useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Clock, ShieldCheck, Truck } from 'lucide-react';

export default function EmptyCart() {
  const navigate = useNavigate();

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <div className="card-3d p-8 sm:p-11 text-center space-y-6">
        <div className="pedestal-3d pedestal-shadow w-24 h-24 rounded-3xl mx-auto flex items-center justify-center text-emerald-700 dark:text-emerald-400">
          <ShoppingBag size={40} strokeWidth={1.8} />
        </div>

        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white">
            Giỏ hàng của bạn đang trống
          </h2>
          <p className="text-sm text-stone-500 dark:text-stone-400 max-w-md mx-auto leading-relaxed">
            Khám phá hàng trăm mặt hàng thịt cá tươi chuẩn lạnh, rau củ hữu cơ Đà Lạt và trái cây
            theo mùa được giao tận cửa trong 2 giờ.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <button
            onClick={() => navigate('/home')}
            className="btn-3d-green w-full sm:w-auto px-7 py-3.5 rounded-2xl text-sm"
          >
            <span>Đi chợ ngay</span>
            <ArrowRight size={16} />
          </button>
          <button
            onClick={() => navigate('/category?sale=true')}
            className="btn-3d-white w-full sm:w-auto px-6 py-3.5 rounded-2xl text-sm"
          >
            <span>Xem kệ giảm giá</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5 pt-5 border-t border-stone-200/70 dark:border-white/10 text-xs">
          <div className="p-3 rounded-2xl bg-[#F5F4EE] dark:bg-white/5 space-y-1">
            <Clock size={17} className="mx-auto text-emerald-600" />
            <div className="font-bold text-stone-800 dark:text-stone-200">Giao 2 Giờ</div>
          </div>
          <div className="p-3 rounded-2xl bg-[#F5F4EE] dark:bg-white/5 space-y-1">
            <Truck size={17} className="mx-auto text-emerald-600" />
            <div className="font-bold text-stone-800 dark:text-stone-200">Freeship 300K</div>
          </div>
          <div className="p-3 rounded-2xl bg-[#F5F4EE] dark:bg-white/5 space-y-1">
            <ShieldCheck size={17} className="mx-auto text-emerald-600" />
            <div className="font-bold text-stone-800 dark:text-stone-200">100% Tươi sạch</div>
          </div>
        </div>
      </div>
    </div>
  );
}
