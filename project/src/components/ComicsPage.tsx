import { useEffect, useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Comic {
  id: string;
  title: string;
  author: string;
  price: number;
  cover_image: string;
  country: string;
  genre: string;
}

export default function ComicsPage({ onNavigate }: { onNavigate: (page: 'detail', id: string) => void }) {
  const [comics, setComics] = useState<Comic[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');

  useEffect(() => {
    loadComics();
  }, []);

  const loadComics = async () => {
    try {
      const { data, error } = await supabase
        .from('comics')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setComics(data || []);
    } catch (error) {
      console.error('Error loading comics:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredComics = comics.filter((comic) => {
    const matchesSearch = comic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comic.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCountry = selectedCountry === 'all' || comic.country === selectedCountry;
    const matchesGenre = selectedGenre === 'all' || comic.genre === selectedGenre;
    return matchesSearch && matchesCountry && matchesGenre;
  });

  const countries = Array.from(new Set(comics.map(c => c.country))).sort();
  const genres = Array.from(new Set(comics.map(c => c.genre))).sort();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Browse Comics</h1>
        <p className="text-gray-600 text-lg">Explore our collection of African-made comics</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search comics or authors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent appearance-none"
              >
                <option value="all">All Countries</option>
                {countries.map((country) => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent appearance-none"
              >
                <option value="all">All Genres</option>
                {genres.map((genre) => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-96"></div>
          ))}
        </div>
      ) : filteredComics.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredComics.map((comic) => (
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
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1 line-clamp-2 group-hover:text-orange-600 transition-colors">
                  {comic.title}
                </h3>
                <p className="text-gray-600 text-sm mb-2">{comic.author}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-orange-600">${comic.price}</span>
                  <span className="text-xs text-gray-500">{comic.country}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg">
          <p className="text-gray-600 text-lg">No comics found matching your criteria</p>
        </div>
      )}
    </div>
  );
}
