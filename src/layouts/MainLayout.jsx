import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="pb-24 md:pb-10">
        {children}
      </main>

      <BottomNav />
    </div>
  );
}

export default MainLayout;