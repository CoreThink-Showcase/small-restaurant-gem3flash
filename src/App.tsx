import { useState } from 'react'
import { ShoppingCart, MessageSquare, Menu as MenuIcon, X, Phone, MapPin, Clock } from 'lucide-react'
import Menu from './components/Menu'
import ChatBot from './components/ChatBot'
import Cart from './components/Cart'
import { MenuItem } from './data/menu'

interface CartItem extends MenuItem {
  quantity: number;
}

function App() {
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans w-full">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-3xl font-serif font-bold text-orange-600 tracking-tight">Mom's Kitchen</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#menu" className="text-stone-600 hover:text-orange-600 font-medium transition-colors">Menu</a>
              <a href="#about" className="text-stone-600 hover:text-orange-600 font-medium transition-colors">About</a>
              <a href="#contact" className="text-stone-600 hover:text-orange-600 font-medium transition-colors">Contact</a>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-stone-600 hover:text-orange-600 transition-colors"
              >
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-orange-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

            <div className="md:hidden flex items-center gap-4">
              <button onClick={() => setIsCartOpen(true)} className="relative p-2">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-orange-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
              <button onClick={() => setIsNavOpen(!isNavOpen)} className="p-2">
                {isNavOpen ? <X /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isNavOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-20 md:hidden">
          <div className="p-4 space-y-4">
            <a href="#menu" onClick={() => setIsNavOpen(false)} className="block text-2xl font-bold p-4 border-b border-stone-100">Menu</a>
            <a href="#about" onClick={() => setIsNavOpen(false)} className="block text-2xl font-bold p-4 border-b border-stone-100">About</a>
            <a href="#contact" onClick={() => setIsNavOpen(false)} className="block text-2xl font-bold p-4 border-b border-stone-100">Contact</a>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <header className="pt-40 pb-24 px-4 text-center bg-gradient-to-b from-orange-50 to-stone-50">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-700 rounded-full text-sm font-bold mb-6 tracking-wide uppercase">
            Now Delivering to Your Neighborhood
          </span>
          <h1 className="text-5xl md:text-8xl font-serif font-bold mb-8 leading-tight">
            Taste the Love in <br />
            <span className="text-orange-600">Every Single Bite.</span>
          </h1>
          <p className="text-xl text-stone-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Authentic family recipes passed down through generations, prepared with fresh local ingredients and a whole lot of heart.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#menu" className="bg-orange-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-orange-700 transition-all shadow-xl shadow-orange-200 hover:-translate-y-1">
              Explore Our Menu
            </a>
            <button 
              onClick={() => setIsChatOpen(true)}
              className="bg-white text-stone-900 border-2 border-stone-200 px-10 py-4 rounded-2xl font-bold text-lg hover:border-orange-600 hover:text-orange-600 transition-all"
            >
              Ask a Question
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-24">
        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
            <p className="text-stone-500">Hot and fresh to your door in 30-45 minutes.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <MapPin size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Local Ingredients</h3>
            <p className="text-stone-500">We source everything from local farmers markets.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <Phone size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Easy Ordering</h3>
            <p className="text-stone-500">Order online or chat with our AI assistant.</p>
          </div>
        </div>

        <section id="menu" className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Signature Menu</h2>
            <p className="text-stone-500 max-w-xl mx-auto">From spicy curries to sweet treats, discover the flavors that make Mom's Kitchen special.</p>
          </div>
          <Menu onAddToCart={addToCart} />
        </section>

        <section id="contact" className="bg-stone-900 rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Visit Us Today</h2>
              <p className="text-stone-400 text-lg mb-8">We're located in the heart of the city. Come say hi and smell the spices!</p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <MapPin className="text-orange-500" />
                  <span>123 Flavor Street, Foodie City, FC 12345</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-orange-500" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="text-orange-500" />
                  <span>Mon-Sun: 11:00 AM - 10:00 PM</span>
                </div>
              </div>
            </div>
            <div className="h-80 bg-stone-800 rounded-3xl border border-stone-700 flex items-center justify-center">
              <p className="text-stone-500 italic">[Map Placeholder]</p>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 blur-[100px] rounded-full" />
        </section>
      </main>

      {/* Floating Chat Button */}
      <button 
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-8 right-8 bg-orange-600 text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-all z-50 group"
      >
        <MessageSquare size={28} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-stone-900 px-4 py-2 rounded-xl shadow-lg font-bold text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Need help? Chat with us!
        </span>
      </button>

      {/* Components */}
      <ChatBot 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        onAddToCart={addToCart}
      />
      
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />

      <footer className="bg-stone-50 border-t border-stone-200 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="text-2xl font-serif font-bold text-orange-600">Mom's Kitchen</span>
          <div className="flex gap-8 text-stone-500 font-medium">
            <a href="#" className="hover:text-orange-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-orange-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-orange-600 transition-colors">Instagram</a>
          </div>
          <p className="text-stone-400">&copy; 2026 Mom's Kitchen. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
