import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import HomePage from './components/HomePage';
import ComicsPage from './components/ComicsPage';
import ComicDetail from './components/ComicDetail';
import CartPage from './components/CartPage';
import CheckoutPage from './components/CheckoutPage';
import { CartProvider } from './context/CartContext';

type Page = 'home' | 'comics' | 'detail' | 'cart' | 'checkout';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedComicId, setSelectedComicId] = useState<string | null>(null);

  const navigateTo = (page: Page, comicId?: string) => {
    setCurrentPage(page);
    if (comicId) setSelectedComicId(comicId);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header currentPage={currentPage} onNavigate={navigateTo} />

        {currentPage === 'home' && <HomePage onNavigate={navigateTo} />}
        {currentPage === 'comics' && <ComicsPage onNavigate={navigateTo} />}
        {currentPage === 'detail' && selectedComicId && (
          <ComicDetail comicId={selectedComicId} onNavigate={navigateTo} />
        )}
        {currentPage === 'cart' && <CartPage onNavigate={navigateTo} />}
        {currentPage === 'checkout' && <CheckoutPage onNavigate={navigateTo} />}

        <Footer onNavigate={navigateTo} />
      </div>
    </CartProvider>
  );
}

function Header({ currentPage, onNavigate }: { currentPage: Page; onNavigate: (page: Page) => void }) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <button
            onClick={() => onNavigate('home')}
            className="text-2xl font-bold text-orange-600 hover:text-orange-700 transition-colors"
          >
            AfriComics
          </button>

          <div className="flex items-center gap-8">
            <button
              onClick={() => onNavigate('home')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'home' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('comics')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'comics' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'
              }`}
            >
              Browse Comics
            </button>
            <button
              onClick={() => onNavigate('cart')}
              className="relative p-2 text-gray-700 hover:text-orange-600 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

function Footer({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-orange-500 mb-4">AfriComics</h3>
            <p className="text-gray-400 text-sm">
              Celebrating African storytelling through authentic comics created by talented African artists and writers.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-orange-500 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('comics')} className="hover:text-orange-500 transition-colors">
                  Browse Comics
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <p className="text-gray-400 text-sm">
              Discover stories that reflect the diversity, culture, and imagination of the African continent.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 AfriComics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default App;
