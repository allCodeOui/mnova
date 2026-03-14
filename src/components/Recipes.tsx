import { ChefHat, Clock, Users } from 'lucide-react';

const recipes = [
  {
    title: 'Tarte au Citron Meringuée',
    description: 'Une tarte classique sublimée par notre poudre de zeste de citron pour une explosion de saveurs.',
    time: '45 min',
    servings: '6-8',
    image: 'https://images.pexels.com/photos/1414234/pexels-photo-1414234.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Cookies au Citron',
    description: 'Des cookies moelleux et parfumés, parfaits pour le goûter ou accompagner votre thé.',
    time: '30 min',
    servings: '12',
    image: 'https://images.pexels.com/photos/890577/pexels-photo-890577.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Poulet au Citron',
    description: 'Un plat savoureux où le zeste de citron apporte une touche méditerranéenne inoubliable.',
    time: '1h',
    servings: '4',
    image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function Recipes() {
  return (
    <section id="recipes" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <ChefHat className="w-12 h-12 text-green-600 mx-auto mb-4" />
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Idées Recettes</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez comment utiliser notre poudre de zeste de citron dans vos recettes préférées
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {recipes.map((recipe, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover transition transform hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{recipe.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{recipe.description}</p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{recipe.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>{recipe.servings} pers.</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Vous avez une recette à partager ?</p>
          <button className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold border-2 border-green-600 hover:bg-green-600 hover:text-white transition shadow-md">
            Envoyez-nous votre recette
          </button>
        </div>
      </div>
    </section>
  );
}
