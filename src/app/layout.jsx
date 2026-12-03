import './globals.css';
import { StoreProvider } from '../context/StoreContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import SearchModal from '../components/SearchModal';
import MobileNavDrawer from '../components/MobileNavDrawer';
import ToastNotification from '../components/ToastNotification';

export const metadata = {
  title: 'ZEALOTS® | Contemporary Luxury Streetwear & Heavyweight Apparel',
  description: 'Minimalist luxury streetwear featuring custom 450 GSM French Terry hoodies, 260 GSM oversized tees, curved barrel denim, and architectural co-ord sets.',
  keywords: 'ZEALOTS, luxury streetwear, oversized hoodies, heavyweight tees, 450 GSM, barrel denim, contemporary fashion, men fashion, women streetwear',
  openGraph: {
    title: 'ZEALOTS® | Premium Streetwear Clothing',
    description: 'Explore the latest drops in heavy cotton silhouettes, linen tailoring, and archival denim.',
    url: 'https://zealots.com',
    siteName: 'ZEALOTS®',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-neutral-900 antialiased selection:bg-black selection:text-white">
        <StoreProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <SearchModal />
          <MobileNavDrawer />
          <ToastNotification />
        </StoreProvider>
      </body>
    </html>
  );
}
