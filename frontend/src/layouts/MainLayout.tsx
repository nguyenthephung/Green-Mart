import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '../components/Guest/Header';
import Footer from '../components/Guest/Footer';

export default function MainLayout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname]);

  const isFullWidthPage =
    location.pathname === '/home' ||
    location.pathname.startsWith('/ordertracking') ||
    location.pathname.startsWith('/productdetail') ||
    location.pathname.startsWith('/category') ||
    location.pathname.startsWith('/search') ||
    location.pathname.startsWith('/flash-sale');

  return (
    <div className="font-sans flex flex-col min-h-screen bg-[#FDF9EE] dark:bg-[#171913] text-[#252721] dark:text-[#F7F4E8]">
      <Header />
      <main
        className={`flex-1 ${
          isFullWidthPage ? 'w-full' : 'w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8'
        }`}
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
