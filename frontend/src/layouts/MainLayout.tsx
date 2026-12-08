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
    <div className="font-sans flex flex-col min-h-screen bg-[#F7F6F2] dark:bg-[#0E1311] text-stone-900 dark:text-stone-100">
      <Header />
      <main
        className={`flex-1 ${
          isFullWidthPage ? 'w-full' : 'w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8'
        }`}
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
