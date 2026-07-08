import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from '../Footer';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 relative">
      <Navbar />
      <main className="flex-grow pt-32">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
