import { useEffect, useState } from 'react';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';

interface Comic {
  id: string;
  title: string;
  author: string;
  price: number;
  cover_image: string;
  country: string;
  genre: string;
  description: string;
  pages: number;
  language: string;
  published_year: number;
}

export default function ComicDetail({
  comicId,
  onNavigate,
}: {
  comicId: string;
  onNavigate: (page: 'comics' | 'cart') => void;
}) {
  const [comic, setComic] = useState<Comic | null>(null);
  const [loading, setLoading] = useState(true);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    loadComic();
  }, [comicId]);

  const loadComic = async () => {
    try {
      const { data, error } = await supabase
        .from('comics')
        .select('*')
        .eq('id', comicId)
        .maybeSingle();

      if (error) throw error;
      setComic(data);
    } catch (error) {
      console.error('Error loading comic:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (comic) {
      addToCart({
        id: comic.id,
        title: comic.title,
        price: comic.price,
        cover_image: comic.cover_image,
      });
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse">
          <div className="h-8 w-32 bg-gray-200 rounded mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-[2/3] bg-gray-200 rounded-lg"></div>
            <div className="space-y-4">
              <div className="h-10 bg-gray-200 rounded"></div>
              <div className="h-6 bg-gray-200 rounded w-1/2"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!comic) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-center text-gray-600">Comic not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => onNavigate('comics')}
        className="flex items-center gap-2 text-gray-600 hover:text-orange-600 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Comics
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="relative">
          <div className="sticky top-24">
            <img
              src={comic.cover_image}
              alt={comic.title}
              className="w-full rounded-lg shadow-2xl"
            />
          </div>
        </div>

        <div>
          <div className="mb-6">
            <span className="inline-block bg-orange-100 text-orange-800 text-sm px-3 py-1 rounded-full mb-4">
              {comic.genre}
            </span>
            <h1 className="text-4xl font-bold mb-2">{comic.title}</h1>
            <p className="text-xl text-gray-600 mb-4">by {comic.author}</p>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="text-gray-600 text-sm">(5.0)</span>
            </div>

            <div className="text-4xl font-bold text-orange-600 mb-6">
              ${comic.price}
            </div>
          </div>

          <div className="border-t border-b border-gray-200 py-6 mb-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Country:</span>
                <span className="ml-2 font-semibold">{comic.country}</span>
              </div>
              <div>
                <span className="text-gray-600">Pages:</span>
                <span className="ml-2 font-semibold">{comic.pages}</span>
              </div>
              <div>
                <span className="text-gray-600">Language:</span>
                <span className="ml-2 font-semibold">{comic.language}</span>
              </div>
              <div>
                <span className="text-gray-600">Year:</span>
                <span className="ml-2 font-semibold">{comic.published_year}</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3">Description</h2>
            <p className="text-gray-700 leading-relaxed">{comic.description}</p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
            </button>
            <button
              onClick={() => onNavigate('cart')}
              className="px-8 py-4 border-2 border-orange-600 text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
            >
              View Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
