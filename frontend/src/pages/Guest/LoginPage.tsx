import React, { useState } from 'react';
import { useUserStore } from '../../stores/useUserStore';
import { useToast } from '../../hooks/useNewToast';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, ArrowLeft, ShieldCheck, Clock, Leaf } from 'lucide-react';
import vegHero from '../../assets/category-hero/vegetables.jpg';

interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const login = useUserStore(state => state.login);
  const toast = useToast();

  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (error) setError('');
  };

  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    try {
      setIsLoading(true);
      setError('');

      const popup = window.open(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/${provider}`,
        'socialLogin',
        'width=500,height=600,scrollbars=yes,resizable=yes'
      );

      if (!popup) {
        throw new Error('Trình duyệt đã chặn cửa sổ bật lên.');
      }

      const messageListener = async (event: MessageEvent) => {
        if (
          event.origin !==
          (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace('/api', '')
        ) {
          return;
        }

        if (event.data.type === 'SOCIAL_LOGIN_SUCCESS') {
          window.removeEventListener('message', messageListener);
          popup.close();
          localStorage.setItem('token', event.data.token);
          localStorage.setItem('user', JSON.stringify(event.data.user));
          useUserStore.getState().setUser(event.data.user);
          const { syncGuestCartToServer } = (
            await import('../../stores/useCartStore')
          ).useCartStore.getState();
          await syncGuestCartToServer();
          navigate('/home');
        } else if (event.data.type === 'SOCIAL_LOGIN_ERROR') {
          window.removeEventListener('message', messageListener);
          popup.close();
          const errorMsg = event.data.message || 'Đăng nhập thất bại';
          setError(errorMsg);
          toast.error('Đăng nhập thất bại!', errorMsg);
        }
      };

      window.addEventListener('message', messageListener);
      const checkClosed = setInterval(() => {
        if (popup.closed) {
          clearInterval(checkClosed);
          window.removeEventListener('message', messageListener);
          setIsLoading(false);
        }
      }, 1000);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Đăng nhập thất bại';
      setError(errorMsg);
      toast.error('Đăng nhập thất bại!', errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const result = await login(formData.email, formData.password);
      if (result.success) {
        toast.loginSuccess();
        if (formData.email === 'admin@greenmart.com') {
          navigate('/admin/dashboard');
        } else {
          navigate('/home');
        }
      } else {
        const errorMsg = result.message || 'Email hoặc mật khẩu không chính xác';
        setError(errorMsg);
        toast.error('Đăng nhập thất bại!', errorMsg);
      }
    } catch {
      const errorMsg = 'Đã có lỗi xảy ra. Vui lòng thử lại.';
      setError(errorMsg);
      toast.error('Có lỗi xảy ra!', errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] dark:bg-[#0E1311] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden card-3d p-0">
        {/* Left 3D Brand Showcase Panel */}
        <div className="hidden lg:flex lg:col-span-5 bg-[#0F3D2E] text-white p-9 flex-col justify-between relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 80% 20%, rgba(52, 211, 153, 0.25) 0%, transparent 55%)',
            }}
          />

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
              Thực phẩm tươi chuẩn sạch cho căn bếp hiện đại
            </h1>

            <div className="space-y-3 text-xs text-emerald-100/85">
              <div className="flex items-center gap-2.5">
                <Clock size={15} className="text-emerald-300 shrink-0" />
                <span>Giao tận cửa trong 2 giờ nội thành</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Leaf size={15} className="text-emerald-300 shrink-0" />
                <span>Tích điểm & nhận Voucher nông sản mỗi tuần</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={15} className="text-emerald-300 shrink-0" />
                <span>Đổi trả miễn phí 100% trong 7 ngày</span>
              </div>
            </div>
          </div>

          {/* 3D Floating Produce Card */}
          <div className="relative z-10 mt-8 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center gap-3">
            <img
              src={vegHero}
              alt="Rau củ hữu cơ"
              className="w-16 h-16 rounded-xl object-cover shrink-0"
            />
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                Chuẩn VietGAP
              </span>
              <p className="text-xs font-bold text-white mt-0.5">
                Thu hoạch sáng sớm từ nông trại Đà Lạt
              </p>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 bg-white dark:bg-[#161D1A]">
          <div className="max-w-md mx-auto">
            <button
              onClick={() => navigate('/home')}
              className="lg:hidden mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-stone-900 dark:hover:text-white"
            >
              <ArrowLeft size={15} />
              <span>Trang chủ</span>
            </button>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white">
              Đăng nhập tài khoản
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400 mt-1.5">
              Chưa là thành viên?{' '}
              <Link
                to="/register"
                className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Tạo tài khoản mới
              </Link>
            </p>

            {error && (
              <div className="mt-5 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25 text-xs font-semibold text-rose-700 dark:text-rose-300">
                {error}
              </div>
            )}

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1.5"
                >
                  Địa chỉ Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F4F3ED] dark:bg-white/6 border border-stone-200 dark:border-white/10 text-sm font-medium text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-emerald-600 focus:bg-white dark:focus:bg-[#1C2622]"
                    placeholder="ban@email.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="password"
                    className="block text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300"
                  >
                    Mật khẩu
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    Quên mật khẩu?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#F4F3ED] dark:bg-white/6 border border-stone-200 dark:border-white/10 text-sm font-medium text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-emerald-600 focus:bg-white dark:focus:bg-[#1C2622]"
                    placeholder="Nhập mật khẩu"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-stone-600 dark:text-stone-300 cursor-pointer">
                <input
                  name="rememberMe"
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  className="rounded border-stone-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>Duy trì đăng nhập trên thiết bị này</span>
              </label>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-3d-green w-full py-3.5 rounded-2xl text-sm disabled:opacity-60"
              >
                {isLoading ? 'Đang xác thực...' : 'Đăng nhập ngay'}
              </button>
            </form>

            <div className="my-6 flex items-center gap-3 text-xs text-stone-400">
              <div className="flex-1 h-px bg-stone-200 dark:bg-white/10" />
              <span>Hoặc đăng nhập nhanh</span>
              <div className="flex-1 h-px bg-stone-200 dark:bg-white/10" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSocialLogin('google')}
                className="btn-3d-white py-2.5 px-4 rounded-xl text-xs font-bold"
              >
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin('facebook')}
                className="btn-3d-white py-2.5 px-4 rounded-xl text-xs font-bold"
              >
                <span>Facebook</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
