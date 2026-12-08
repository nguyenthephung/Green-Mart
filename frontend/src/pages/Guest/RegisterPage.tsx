import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, Lock, Leaf, ShieldCheck } from 'lucide-react';
import { useUserStore } from '../../stores/useUserStore';
import { useToast } from '../../hooks/useNewToast';
import fruitsHero from '../../assets/category-hero/fruits.jpg';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});
  const [message, setMessage] = useState('');

  const navigate = useNavigate();
  const register = useUserStore(state => state.register);
  const toast = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      const errorMsg = 'Vui lòng điền đầy đủ thông tin bắt buộc';
      setErrors({ general: errorMsg });
      toast.error('Thông tin chưa đầy đủ!', errorMsg);
      return;
    }

    if (password !== confirmPassword) {
      const errorMsg = 'Mật khẩu xác nhận không khớp';
      setErrors({ confirmPassword: errorMsg });
      toast.error('Mật khẩu không khớp!', errorMsg);
      return;
    }

    setIsLoading(true);
    setErrors({});
    setMessage('');

    try {
      const result = await register(name, email, password, phone);

      if (result.success) {
        setMessage('Đăng ký thành công! Đang chuyển hướng...');
        toast.success('Đăng ký thành công!', 'Chào mừng bạn đến với GreenMart!');
        navigate('/home');
      } else {
        setMessage(result.message);
        toast.error('Đăng ký thất bại!', result.message || 'Vui lòng kiểm tra lại thông tin');
        if (result.errors) setErrors(result.errors);
      }
    } catch {
      const errorMsg = 'Lỗi kết nối. Vui lòng thử lại.';
      setMessage(errorMsg);
      toast.error('Có lỗi xảy ra!', errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] dark:bg-[#0E1311] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden card-3d p-0">
        {/* Left 3D Showcase */}
        <div className="hidden lg:flex lg:col-span-5 bg-[#0F3D2E] text-white p-9 flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <button
              onClick={() => navigate('/home')}
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-200 hover:text-white cursor-pointer"
            >
              <ArrowLeft size={15} />
              <span>Quay lại cửa hàng</span>
            </button>

            <div className="flex items-center gap-3 pt-2">
              <div className="w-11 h-11 rounded-2xl p-0.5 bg-gradient-to-b from-emerald-400 to-emerald-800 shadow-[0_3px_0_#061811]">
                <img
                  src="/logo.jpg"
                  alt="GreenMart"
                  className="w-full h-full object-cover rounded-[14px]"
                />
              </div>
              <span className="font-display text-2xl font-extrabold">
                Green<span className="text-emerald-300">Mart</span>
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-tight">
              Mở tài khoản thành viên nhận ngay ưu đãi đi chợ
            </h1>

            <div className="space-y-3 text-xs text-emerald-100/85">
              <div className="flex items-center gap-2.5">
                <Leaf size={15} className="text-emerald-300 shrink-0" />
                <span>Tặng lượt quay Vòng Xoay May Mắn săn Voucher</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={15} className="text-emerald-300 shrink-0" />
                <span>Lưu sổ địa chỉ & theo dõi lộ trình đơn hàng trực tuyến</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-8 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center gap-3">
            <img
              src={fruitsHero}
              alt="Trái cây tươi"
              className="w-16 h-16 rounded-xl object-cover shrink-0"
            />
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                Đặc quyền mới
              </span>
              <p className="text-xs font-bold text-white mt-0.5">
                Miễn phí giao hàng cho đơn từ 300.000₫
              </p>
            </div>
          </div>
        </div>

        {/* Right Registration Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 bg-white dark:bg-[#161D1A]">
          <div className="max-w-md mx-auto">
            <button
              onClick={() => navigate('/home')}
              className="lg:hidden mb-5 inline-flex items-center gap-1.5 text-xs font-bold text-stone-500"
            >
              <ArrowLeft size={15} />
              <span>Trang chủ</span>
            </button>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white">
              Đăng ký thành viên
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
              Đã có tài khoản?{' '}
              <Link
                to="/login"
                className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Đăng nhập
              </Link>
            </p>

            {message && (
              <div
                className={`mt-4 p-3 rounded-xl text-xs font-semibold border ${
                  message.includes('thành công')
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                  <input
                    type="text"
                    placeholder="Họ và tên"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F4F3ED] dark:bg-white/6 border border-stone-200 dark:border-white/10 text-sm font-medium text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
              </div>

              <div>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                  <input
                    type="email"
                    placeholder="Địa chỉ Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F4F3ED] dark:bg-white/6 border border-stone-200 dark:border-white/10 text-sm font-medium text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
              </div>

              <div>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                  <input
                    type="tel"
                    placeholder="Số điện thoại nhận hàng (VD: 0901234567)"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F4F3ED] dark:bg-white/6 border border-stone-200 dark:border-white/10 text-sm font-medium text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
              </div>

              <div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                  <input
                    type="password"
                    placeholder="Mật khẩu (tối thiểu 6 ký tự)"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F4F3ED] dark:bg-white/6 border border-stone-200 dark:border-white/10 text-sm font-medium text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password}</p>}
              </div>

              <div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                  <input
                    type="password"
                    placeholder="Nhập lại mật khẩu xác nhận"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F4F3ED] dark:bg-white/6 border border-stone-200 dark:border-white/10 text-sm font-medium text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-rose-600">{errors.confirmPassword}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-3d-green w-full py-3.5 rounded-2xl text-sm mt-2 disabled:opacity-60"
              >
                {isLoading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản ngay'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
