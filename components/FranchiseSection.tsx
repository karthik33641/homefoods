import React from 'react';
import { ArrowRight } from 'lucide-react';

const FranchiseSection: React.FC = () => {
  return (
    <div className="relative w-full py-12 px-4 sm:px-6 lg:px-8 bg-[#F5F5F0] overflow-hidden">
      {/* Background Texture - Dot Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(#a8a29e 1.5px, transparent 1.5px)`,
          backgroundSize: '12px 12px'
        }}
      />

      {/* Village Sketch Background - Bottom Layer */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 md:h-32 z-0 opacity-40 pointer-events-none mix-blend-multiply"
        style={{
          backgroundImage: `url('https://img.freepik.com/premium-vector/village-scene-drawing-countryside-landscape-sketch_102902-1430.jpg?w=1400')`,
          backgroundSize: 'contain',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'repeat-x',
          filter: 'grayscale(100%)'
        }}
      />

      <div className="max-w-[1200px] mx-auto relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4">

        {/* Left Column: Snack Cluster (Scaled Down) */}
        <div className="relative flex-shrink-0 w-full lg:w-auto flex justify-center lg:block pl-0 lg:pl-8">
          <div className="relative w-[250px] h-[250px]">
            {/* Top Right - Mixture */}
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full border-[3px] border-[#EA580C] overflow-hidden shadow-lg z-10">
              <img src="/images/snacks/mixture.png" className="w-full h-full object-cover" alt="Mixture" />
            </div>
            {/* Top Left/Center - Laddus (Main Focus) */}
            <div className="absolute top-6 left-6 w-32 h-32 rounded-full border-[4px] border-[#EA580C] overflow-hidden shadow-2xl z-20">
              <img src="/images/snacks/laddu.png" className="w-full h-full object-cover" alt="Laddus" />
            </div>
            {/* Bottom Left - Murukku/Savoury */}
            <div className="absolute bottom-6 left-0 w-20 h-20 rounded-full border-[3px] border-[#EA580C] overflow-hidden shadow-lg z-10">
              <img src="/images/snacks/murukku.png" className="w-full h-full object-cover" alt="Murukku" />
            </div>
            {/* Bottom Right - Jalebi/Sweet */}
            <div className="absolute bottom-0 right-6 w-24 h-24 rounded-full border-[3px] border-[#EA580C] overflow-hidden shadow-lg z-10">
              <img src="/images/snacks/jalebi.png" className="w-full h-full object-cover" alt="Jalebi" />
            </div>
          </div>
        </div>

        {/* Center Column: Text Content (Compact) */}
        <div className="text-center flex-1 px-4">
          <div className="inline-flex items-center justify-center space-x-2 mb-2 group cursor-pointer">
            <span className="text-[#4CAF50] font-serif italic text-base font-medium">Franchise Opportunity with Pure Home Foods</span>
            <div className="flex items-center">
              <div className="h-[2px] bg-[#4CAF50] w-8 relative">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[5px] border-l-[#4CAF50]"></div>
              </div>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold font-sans text-[#1C1917] mb-2 leading-tight">
            Partner with Pure Home Foods
          </h2>
          <p className="text-xl md:text-2xl text-[#1C1917] font-bold mb-6">
            Authentic taste, low risk, high rewards!
          </p>

          <button className="inline-flex items-center px-6 py-2.5 bg-[#59B52F] hover:bg-[#4ea028] text-white text-base font-bold rounded-md transition-all transform hover:scale-105 shadow-lg group">
            Get Started
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
          </button>
        </div>

        {/* Right Column: Store Front Image (Scaled Down) */}
        <div className="hidden lg:block relative w-[320px]">
          {/* Store Image */}
          <div className="relative z-10">
            <img src="/store-front-final.png"
              alt="Pure Store Front"
              className="w-full h-auto drop-shadow-2xl relative z-20" />
          </div>

          {/* Brown Ground/Mound at bottom */}
          <div className="absolute -bottom-16 -left-12 -right-12 h-24 bg-[#4D2413] rounded-[50%] blur-sm z-10"></div>
        </div>
      </div>
    </div>
  );
};

export default FranchiseSection;
