import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-canvas-light">
      <Navbar />
      <main className="flex-1 pt-16 lg:pt-20" id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}