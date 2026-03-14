import { ShoppingCart, Check, Leaf, Droplet, Wind } from 'lucide-react';
import { useCart } from '../context/CartContext';

const products = [
  {
    id: 'mnova-50g',
    size: '50g',
    price: 15,
    popular: false,
    description: 'Parfait pour tester',
    image: '/product2.png',
  },
  {
    id: 'mnova-100g',
    size: '100g',
    price: 25,
    popular: true,
    description: 'Format recommandé',
    image: '/product1.png',
  },
  {
    id: 'mnova-250g',
    size: '250g',
    price: 45,
    popular: false,
    description: 'Pour les familles',
    image: '/product3.png',
  },
];

const features = [
  { icon: Leaf, label: '100% naturel', description: 'Sans additifs' },
  { icon: Wind, label: 'Riche en arôme', description: 'Saveur concentrée' },
  { icon: Check, label: 'Sans conservateurs', description: 'Pur produit' },
  { icon: Droplet, label: 'Idéal pour pâtisserie', description: 'Texture parfaite' },
  { icon: Leaf, label: 'Parfait pour cuisine', description: 'Polyvalent' },
  { icon: Wind, label: 'Excellent pour boissons', description: 'Saveur délicieuse' },
];

export default function Products() {
  const { addToCart } = useCart();

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: `Poudre de Zeste de Citron ${product.size}`,
      price: product.price,
      size: product.size,
    });
  };

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Produits</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choisissez le format qui vous convient. Tous nos produits sont 100% naturels
            et conditionnés dans des sachets hermétiques.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {products.map((product) => (
            <div
              key={product.id}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-3 overflow-hidden duration-300 ${
                product.popular ? 'ring-2 ring-green-600 md:scale-105' : ''
              }`}
            >
              {product.popular && (
                <div className="absolute top-4 right-4 bg-green-600 text-white px-4 py-1 text-sm font-semibold rounded-full z-10">
                  Populaire
                </div>
              )}

              <div className="relative h-48 bg-gradient-to-br from-green-100 to-yellow-100 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.size}
                  className="w-full h-full object-cover transition transform hover:scale-110 duration-500"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.style.display = 'flex';
                    e.currentTarget.parentElement!.style.alignItems = 'center';
                    e.currentTarget.parentElement!.style.justifyContent = 'center';
                  }}
                />
                <div className="hidden absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-4xl font-bold text-white">{product.size}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Poudre de Zeste
                </h3>
                <p className="text-sm text-gray-500 mb-2">{product.size} - {product.description}</p>
                <p className="text-gray-600 text-sm mb-4">Saveur pure et naturelle de citron frais</p>

                <div className="mb-6">
                  <div className="text-4xl font-bold text-green-600 mb-1">
                    {product.price}
                    <span className="text-lg text-gray-600 ml-2">DH</span>
                  </div>
                  <p className="text-xs text-gray-500">Format {product.size}</p>
                </div>

                <button
                  onClick={() => handleAddToCart(product)}
                  className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition flex items-center justify-center space-x-2 shadow-md hover:shadow-lg duration-300"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Ajouter au panier</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto bg-gradient-to-br from-green-50 to-yellow-50 rounded-3xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Pourquoi choisir MNOVA
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-semibold">{feature.label}</h4>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
