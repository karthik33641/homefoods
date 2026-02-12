
import React from 'react';
import { ChefHat, Facebook, Instagram, Twitter, Mail, MapPin, Phone, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-stone text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <ChefHat className="w-8 h-8 text-brand-mustard" />
              <span className="text-3xl font-bold font-serif">HomeFoods</span>
            </div>
            <p className="text-stone-400 leading-relaxed">
              Preserving the authentic taste of traditional home-made sweets and savouries for the modern world. Quality you can trust, taste you will remember.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-stone-800 rounded-full hover:bg-brand-orange transition-colors"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-stone-800 rounded-full hover:bg-brand-orange transition-colors"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-stone-800 rounded-full hover:bg-brand-orange transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Contact Column */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold font-serif text-brand-mustard">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-brand-orange mt-1 shrink-0" size={18} />
                <span className="text-stone-400">123 Tradition Lane, Culinary Square, Foodie City, IN 400001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-brand-orange shrink-0" size={18} />
                <span className="text-stone-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-brand-orange shrink-0" size={18} />
                <span className="text-stone-400">hello@homefoods.com</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold font-serif text-brand-mustard">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="text-stone-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="text-stone-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#products" className="text-stone-400 hover:text-white transition-colors">Our Products</a></li>
              <li><a href="#" className="text-stone-400 hover:text-white transition-colors">Franchise Program</a></li>
              <li><a href="#" className="text-stone-400 hover:text-white transition-colors">Shipping Policy</a></li>
            </ul>
          </div>

          {/* Contact Form / Newsletter */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold font-serif text-brand-mustard">Stay Updated</h3>
            <p className="text-stone-400 text-sm">Join our newsletter to get updates on new products and seasonal offers.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-stone-800 border-none rounded-full px-6 py-4 text-white focus:ring-2 focus:ring-brand-orange outline-none"
              />
              <button className="absolute right-2 top-2 p-2 bg-brand-orange rounded-full hover:bg-brand-mustard transition-colors">
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800 text-center text-stone-500 text-sm">
          <p>© {new Date().getFullYear()} HomeFoods Private Limited. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
