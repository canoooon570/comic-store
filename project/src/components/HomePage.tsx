import { useEffect, useState } from 'react';
import { BookOpen, Award, Globe } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Comic {
  id: string;
  title: string;
  author: string;
  price: number;
  cover_image: string;
  country: string;
}

export default function HomePage({ onNavigate }: { onNavigate: (page: 'comics' | 'detail', id?: string) => void }) {
  const [featuredComics, setFeaturedComics] = useState<Comic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedComics();
  }, []);

  const loadFeaturedComics = async () => {
    try {
      const { data, error } = await supabase
        .from('comics')
        .select('*')
        .eq('featured', true)
        .limit(3);

      if (error) throw error;
      setFeaturedComics(data || []);
    } catch (error) {
      console.error('Error loading featured comics:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section className="relative bg-gradient-to-br from-orange-500 to-red-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Discover Authentic African Stories
            </h1>
            <p className="text-xl mb-8 text-orange-50">
              Explore a curated collection of comics created by talented African artists and writers.
              Experience the richness of African culture, mythology, and contemporary narratives.
            </p>
            <button
              onClick={() => onNavigate('comics')}
              className="bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-50 transition-all transform hover:scale-105"
            >
              Browse Comics
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
              <BookOpen className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Authentic Stories</h3>
            <p className="text-gray-600">
              Original narratives rooted in African culture, folklore, and contemporary experiences
            </p>
          </div>

          <div className="text-center p-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
              <Award className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Award-Winning Artists</h3>
            <p className="text-gray-600">
              Work from celebrated African comic creators and emerging talents
            </p>
          </div>

          <div className="text-center p-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
              <Globe className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Pan-African Collection</h3>
            <p className="text-gray-600">
              Comics from across the continent, showcasing diverse perspectives and art styles
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Comics</h2>
            <p className="text-gray-600 text-lg">Handpicked stories you'll love</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-96"></div>
              ))}
            </div>
          ) : featuredComics.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredComics.map((comic) => (
                <div
                  key={comic.id}
                  onClick={() => onNavigate('detail', comic.id)}
                  className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all transform hover:-translate-y-2"
                >
                  <div className="aspect-[2/3] overflow-hidden bg-gray-200">
                    <img
                      src={comic.cover_image}
                      alt={comic.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-xl mb-2 group-hover:text-orange-600 transition-colors">
                      {comic.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">{comic.author}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-orange-600">${comic.price}</span>
                      <span className="text-sm text-gray-500">{comic.country}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading featured comics...</p>
            </div>
          )}

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('comics')}
              className="text-orange-600 font-semibold text-lg hover:text-orange-700 transition-colors"
            >
              View All Comics →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
