import { Award, Leaf, Globe, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">À propos de MNOVA</h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              MNOVA est née de la passion pour la qualité et l'authenticité. Nous croyons que chaque produit doit être un reflet de la excellence marocaine et du respect de la nature.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Notre poudre de zeste de citron est le fruit de années de recherche et de collaboration avec les producteurs locaux du Maroc. Nous sélectionnons rigoureusement les meilleurs citrons pour vous offrir un produit d'exception.
            </p>
            <button className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition shadow-lg hover:shadow-xl">
              Découvrir notre histoire
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Qualité Premium</h3>
              <p className="text-gray-600 text-sm">Produits certifiés 100% naturels</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Écologie</h3>
              <p className="text-gray-600 text-sm">Respectueux de l'environnement</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Livraison Mondiale</h3>
              <p className="text-gray-600 text-sm">Partout au Maroc et à l'étranger</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Communauté</h3>
              <p className="text-gray-600 text-sm">Soutien des producteurs locaux</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-12 shadow-xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Nos Chiffres
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">5K+</div>
              <p className="text-gray-600 font-medium">Clients satisfaits</p>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">100%</div>
              <p className="text-gray-600 font-medium">Produit naturel</p>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">3+</div>
              <p className="text-gray-600 font-medium">Formats disponibles</p>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">2024</div>
              <p className="text-gray-600 font-medium">Depuis l'origine</p>
            </div>
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-r from-green-600 to-green-700 rounded-3xl p-12 text-white">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold mb-4">Notre Engagement</h2>
            <p className="text-lg mb-6 leading-relaxed">
              Nous nous engageons à fournir des produits de haute qualité, à soutenir les producteurs locaux marocains et à réduire notre empreinte écologique. Chaque achat chez MNOVA contribue à la préservation de l'environnement et au développement des communautés rurales.
            </p>
            <button className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition shadow-lg">
              Nos valeurs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
