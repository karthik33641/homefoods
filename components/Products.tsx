
import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
}

const productData: Product[] = [
  { id: 1, name: 'Premium Spicy Mixture', category: 'Savouries', price: '₹240', image: '/images/snacks/mixture.png' },
  { id: 2, name: 'Traditional Murukku', category: 'Savouries', price: '₹180', image: '/images/snacks/murukku.png' },
  { id: 3, name: 'Ribbon Pakoda Special', category: 'Savouries', price: '₹200', image: '/images/snacks/ribbon-pakoda.png' },
  { id: 4, name: 'Crunchy Kara Boondi', category: 'Savouries', price: '₹160', image: '/images/snacks/boondi.png' },
  { id: 5, name: 'Pepper Cashew Nuts', category: 'Savouries', price: '₹450', image: '/images/snacks/cashews.png' },
  { id: 6, name: 'Handcrafted Sev', category: 'Savouries', price: '₹150', image: '/images/snacks/sev.png' },
  { id: 7, name: 'Nendran Banana Chips', category: 'Savouries', price: '₹220', image: '/images/snacks/banana-chips.png' },
  { id: 8, name: 'Authentic Thattai', category: 'Savouries', price: '₹190', image: '/images/snacks/thattai.png' },
];

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
    <div className="relative h-48 overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
        <button className="p-2 bg-white rounded-full text-brand-brown hover:bg-brand-mustard transition-colors">
          <Eye size={18} />
        </button>
        <button className="p-2 bg-white rounded-full text-brand-brown hover:bg-brand-mustard transition-colors">
          <ShoppingCart size={18} />
        </button>
      </div>
    </div>
    <div className="p-4">
      <span className="text-[10px] font-bold text-brand-orange uppercase tracking-wider">{product.category}</span>
      <h3 className="text-base font-bold text-stone-800 mt-1 mb-2 font-serif">{product.name}</h3>
      <div className="flex justify-between items-center">
        <span className="text-brand-brown font-bold text-base">{product.price}</span>
        <button className="text-brand-orange font-semibold text-xs hover:underline decoration-2 underline-offset-4">
          View Details
        </button>
      </div>
    </div>
  </div>
);

const Products: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold font-serif text-brand-brown mb-2">Our Signature Snacks</h2>
        <p className="text-stone-600 max-w-2xl mx-auto text-sm">
          Explore our wide range of handcrafted savouries, made with traditional recipes and the finest cold-pressed oils.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {productData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <button className="px-8 py-3 bg-brand-brown hover:bg-brand-orange text-white font-bold rounded-full transition-all shadow-md text-sm">
          Explore All Snacks
        </button>
      </div>
    </div>
  );
};

export default Products;
