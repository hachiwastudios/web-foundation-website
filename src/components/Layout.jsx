import { Outlet } from 'react-router-dom';
import Header from './common/Header';
import Footer from './common/Footer';
import HachiwaAI from './common/HachiwaAI';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <HachiwaAI />
    </div>
  );
}
