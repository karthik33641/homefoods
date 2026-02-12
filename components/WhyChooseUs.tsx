
import React from 'react';
import { ShieldCheck, Sparkles, Leaf, Timer } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      icon: <ShieldCheck className="w-10 h-10 text-brand-orange" />,
      title: 'Wholesome & Hygienically Prepared',
      description: 'Our kitchens adhere to strict hygiene protocols to ensure safety and purity in every batch.'
    },
    {
      icon: <Sparkles className="w-10 h-10 text-brand-orange" />,
      title: 'Perfect for Every Occasion',
      description: 'Whether it is a festival, a wedding, or a casual snack time, we have the perfect treat for you.'
    },
    {
      icon: <Leaf className="w-10 h-10 text-brand-orange" />,
      title: 'Quality Ingredients',
      description: 'We source only premium, farm-fresh ingredients to maintain the authentic home-made taste.'
    },
    {
      icon: <Timer className="w-10 h-10 text-brand-orange" />,
      title: 'Tradition in Every Bite',
      description: 'Relish recipes that have been refined over decades to bring you the best of ancestral flavors.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2">
          <h4 className="text-brand-mustard font-bold uppercase tracking-widest text-sm mb-4">Why HomeFoods?</h4>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-brand-brown mb-8 leading-tight">
            Commitment to Purity, Handed Down Through Generations.
          </h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="flex flex-col space-y-3">
                <div className="bg-brand-cream p-3 w-fit rounded-xl">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-stone-800">{benefit.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 relative">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=2069&auto=format&fit=crop" 
              alt="Food Quality" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-10 -left-10 bg-white p-6 rounded-2xl shadow-xl hidden sm:block">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-stone-800 font-bold">Safe & Natural</span>
            </div>
            <p className="text-stone-500 text-xs">Certified Organic & Homemade</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
