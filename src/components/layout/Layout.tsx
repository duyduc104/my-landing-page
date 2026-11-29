import { Outlet, ScrollRestoration } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import ContactCta from './ContactCta';
import Footer from './Footer';
import FloatingContact from './FloatingContact';

export default function Layout() {
  return (
    <>
      <Header />
      <div className="container page-grid">
        <main className="page-main">
          <Outlet />
        </main>
        <Sidebar />
      </div>
      <ContactCta />
      <Footer />
      <FloatingContact />
      <ScrollRestoration />
    </>
  );
}
