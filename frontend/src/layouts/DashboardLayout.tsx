import Sidebar from '../components/Guest/myOrder/Sidebar';
import Header from '../components/Guest/Header';
import Footer from '../components/Guest/Footer';

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="font-sans min-h-screen flex flex-col bg-[#F7F6F2] dark:bg-[#0E1311] text-stone-900 dark:text-stone-100">
      <Header />
      <div className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-7 flex gap-6 items-start">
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
