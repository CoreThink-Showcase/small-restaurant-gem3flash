export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Appetizers' | 'Main Course' | 'Desserts' | 'Beverages';
  image: string;
}

export const menuData: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Spring Rolls',
    description: 'Crispy rolls filled with fresh vegetables and glass noodles.',
    price: 8.99,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '2',
    name: 'Mom\'s Special Curry',
    description: 'A rich, aromatic coconut curry with tender chicken and potatoes.',
    price: 16.99,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '3',
    name: 'Pad Thai',
    description: 'Stir-fried rice noodles with shrimp, tofu, peanuts, and bean sprouts.',
    price: 14.99,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '4',
    name: 'Mango Sticky Rice',
    description: 'Sweet glutinous rice served with fresh mango and coconut cream.',
    price: 7.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1566843972142-a7fcb70de55a?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '5',
    name: 'Thai Iced Tea',
    description: 'Sweetened black tea with spices and creamy milk.',
    price: 4.50,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1558857563-b371f31ca704?auto=format&fit=crop&w=400&q=80'
  }
];
