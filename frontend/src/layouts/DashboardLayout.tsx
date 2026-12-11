import Sidebar from '../components/Guest/myOrder/Sidebar';
import Header from '../components/Guest/Header';
import Footer from '../components/Guest/Footer';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="font-sans min-h-screen flex flex-col bg-[#FDF9EE] dark:bg-[#171913] text-[#252721] dark:text-[#F7F4E8]">
      <Header />
      <div className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-6 items-start">
        <aside className="hidden md:block w-64 shrink-0 card-3d overflow-hidden">
          <Sidebar />
        </aside>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
      <Footer />
    </div>
  );
};

export default DashboardLayout;
