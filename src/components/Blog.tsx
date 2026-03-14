import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';

const blogPosts = [
  {
    id: 1,
    title: 'Les bienfaits du zeste de citron pour la santé',
    excerpt: 'Découvrez pourquoi le zeste de citron est bien plus qu\'un simple ingrédient culinaire.',
    date: '15 Mars 2024',
    author: 'MNOVA Team',
    category: 'Santé',
    image: 'https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 2,
    title: 'Comment utiliser la poudre de zeste en pâtisserie',
    excerpt: 'Conseils pratiques pour intégrer notre poudre de zeste dans vos créations sucrées.',
    date: '10 Mars 2024',
    author: 'Chef Pâtissier',
    category: 'Recettes',
    image: 'https://images.pexels.com/photos/2347828/pexels-photo-2347828.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 3,
    title: 'L\'histoire du citron au Maroc',
    excerpt: 'Plongez dans l\'histoire riche du citron marocain et son importance culturelle.',
    date: '5 Mars 2024',
    author: 'Historien',
    category: 'Culture',
    image: 'https://images.pexels.com/photos/7974649/pexels-photo-7974649.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 4,
    title: 'Durabilité et agriculture biologique',
    excerpt: 'Comment nous cultivons nos citrons de manière respectueuse de l\'environnement.',
    date: '1 Mars 2024',
    author: 'MNOVA Team',
    category: 'Écologie',
    image: 'https://images.pexels.com/photos/3962284/pexels-photo-3962284.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const categories = ['Tous', ...new Set(blogPosts.map(post => post.category))];

  const filteredPosts = selectedCategory === 'Tous'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Notre Blog</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Conseils, recettes et actualités sur le zeste de citron et la cuisine marocaine
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === category
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 duration-300 cursor-pointer group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition transform group-hover:scale-110 duration-500"
                />
                <div className="absolute top-4 left-4 bg-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  {post.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4 border-t pt-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>
                </div>

                <button className="inline-flex items-center space-x-2 text-green-600 font-semibold hover:text-green-700 transition group">
                  <span>Lire plus</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition shadow-lg hover:shadow-xl">
            Voir tous les articles
          </button>
        </div>
      </div>
    </section>
  );
}
