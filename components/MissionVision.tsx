
import React from 'react';
import { Target, Heart, Award } from 'lucide-react';

const MissionVision: React.FC = () => {
  const items = [
    {
      icon: <Target className="w-12 h-12 mb-6 text-brand-mustard" />,
      title: 'Our Mission',
      description: 'To bring back the authenticity of home-made food to every table across the globe, ensuring health and heritage go hand in hand.'
    },
    {
      icon: <Award className="w-12 h-12 mb-6 text-brand-mustard" />,
      title: 'Our Vision',
      description: 'To become the global ambassador of traditional Indian culinary arts, empowering home cooks and sustaining traditional food cultures.'
    },
    {
      icon: <Heart className="w-12 h-12 mb-6 text-brand-mustard" />,
      title: 'Our Values',
      description: 'Purity, Integrity, and Tradition. We believe in transparency of ingredients and the timeless value of handmade goodness.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-3 gap-12 text-center">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center group">
            <div className="transform transition-transform duration-300 group-hover:scale-110">
              {item.icon}
            </div>
            <h3 className="text-2xl font-bold font-serif mb-4 text-brand-mustard uppercase tracking-wider">{item.title}</h3>
            <p className="text-stone-300 leading-relaxed max-w-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MissionVision;
