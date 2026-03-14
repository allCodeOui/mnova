import { Leaf, Facebook, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center ">
              {/* <Leaf className="w-8 h-8 text-green-500" /> */}
              <img src="/logooosite.png" alt="MNOVA Logo" className="w-12 h-15" />
              <div>
                <p className="text-xs text-400">Poudre de Zeste</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Ajoutez un zeste de magie à votre cuisine avec nos produits 100% naturels.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#home" className="hover:text-green-500 transition">Accueil</a></li>
              <li><a href="#products" className="hover:text-green-500 transition">Produits</a></li>
              <li><a href="#recipes" className="hover:text-green-500 transition">Recettes</a></li>
              <li><a href="#contact" className="hover:text-green-500 transition">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Informations</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>100% Naturel</li>
              <li>Sans conservateurs</li>
              <li>Livraison au Maroc</li>
              <li>Conditionnement hermétique</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Suivez-nous</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} ZESTE. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
