import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { MenuItem, menuData } from '../data/menu';

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
}

const Menu: React.FC<MenuProps> = ({ onAddToCart }) => {
  const categories = Array.from(new Set(menuData.map(item => item.category)));

  return (
    <div className="space-y-12">
      {categories.map(category => (
        <div key={category}>
          <h3 className="text-2xl font-serif font-bold mb-6 text-stone-800 border-b-2 border-orange-200 pb-2 inline-block">
            {category}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuData
              .filter(item => item.category === category)
              .map(item => (
                <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-md transition-all group">
                  <div className="h-56 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-bold text-stone-900">{item.name}</h4>
                      <span className="text-orange-600 font-bold text-lg">${item.price.toFixed(2)}</span>
                    </div>
                    <p className="text-stone-500 text-sm mb-6 line-clamp-2">{item.description}</p>
                    <button 
                      onClick={() => onAddToCart(item)}
                      className="w-full bg-stone-900 text-white py-3 rounded-xl hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 font-semibold"
                    >
                      <ShoppingCart size={18} /> Add to Order
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Menu;
