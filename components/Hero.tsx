
import React from 'react';
import { ArrowUpRight, ThumbsUp, ShieldCheck, Youtube, Linkedin, Twitter, Facebook } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[95vh] pt-16 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/hero-bg-new.png')" }}>
      {/* Background Texture/Gradient Overlay */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>

      {/* Follow Sidebar */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center space-y-6">
        <div className="flex flex-col items-center space-y-4">
          <a href="#" className="w-8 h-8 rounded-full bg-stone-900 flex items-center justify-center text-white hover:bg-red-600 transition-colors">
            <Youtube size={14} />
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-stone-900 flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
            <Linkedin size={14} />
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-stone-900 flex items-center justify-center text-white hover:bg-sky-500 transition-colors">
            <Twitter size={14} />
          </a>
          <a href="#" className="w-8 h-8 rounded-full bg-stone-900 flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
            <Facebook size={14} />
          </a>
        </div>
        <div className="h-12 w-[1px] bg-white/50"></div>
        <span className="[writing-mode:vertical-lr] text-white text-[10px] font-bold uppercase tracking-widest rotate-180">Follow on</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div className="text-white relative z-20">
            <div className="inline-block bg-[#4CAF50] px-4 py-1.5 rounded-md text-[13px] font-bold mb-6">
              #1 Retail Chain of Home Foods in South Andhra
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-[1.1]">
              Taste the comfort of home in every bite.
            </h1>
            <button className="inline-flex items-center px-8 py-3 bg-[#59B52F] hover:bg-[#4ea028] text-white font-bold rounded-md transition-all group shadow-lg shadow-[#59B52F]/30">
              Show Now
              <ArrowUpRight className="ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" size={18} />
            </button>
          </div>

          {/* Right Content: Store Illustration */}
          <div className="relative flex justify-center lg:justify-end mt-12 lg:mt-0">

            {/* Store Facade */}
            <div className="relative z-10">
              <div className="w-[320px] md:w-[450px] bg-transparent relative"
                style={{
                  maskImage: 'radial-gradient(circle at center, black 40%, transparent 95%)',
                  WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 95%)'
                }}>
                <img src="/images/franchise-store-new.jpg"
                  className="w-full h-auto drop-shadow-2xl"
                  alt="Pure Home Foods Store" />
              </div>
            </div>

            {/* Dark Mound */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] h-[120px] bg-[#3E1C0A] rounded-[100%] blur-md -z-10 translate-y-16"></div>
          </div>
        </div>
      </div>

      {/* Bottom Benefit Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30 mt-16 lg:mt-0">
        <div className="bg-white rounded-t-3xl grid md:grid-cols-3 gap-0 shadow-2xl overflow-hidden translate-y-1">
          <div className="p-8 border-r border-stone-100 group">
            <div className="w-16 h-16 rounded-full bg-stone-900 border-4 border-stone-200 flex items-center justify-center text-white mb-6 group-hover:bg-[#4CAF50] transition-colors">
              <ThumbsUp size={28} />
              <span className="absolute text-[8px] font-bold mt-8 ml-2 bg-[#4CAF50] px-1 rounded">100%</span>
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-3 font-serif">A Wide Range of Traditional Delights</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              From crispy murukkus to soft mysore pak, festive laddus to savory chekkalu, we offer...
            </p>
          </div>

          <div className="p-8 border-r border-stone-100 group">
            <div className="w-16 h-16 rounded-full bg-stone-900 border-4 border-stone-200 flex items-center justify-center text-white mb-6 group-hover:bg-[#4CAF50] transition-colors">
              <div className="relative">
                <ThumbsUp size={28} />
                <div className="absolute -top-1 -right-1 bg-white rounded-full p-0.5">
                  <div className="bg-[#4CAF50] rounded-full p-0.5">
                    <ShieldCheck size={10} />
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-3 font-serif">Wholesome & Hygienically Prepared</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              Made with care in a hygienic setting, our snacks preserve freshness, nutrition, and authentic...
            </p>
          </div>

          <div className="p-8 group">
            <div className="w-16 h-16 rounded-full bg-stone-900 border-4 border-stone-200 flex items-center justify-center text-white mb-6 group-hover:bg-[#4CAF50] transition-colors">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-xl font-bold text-stone-900 mb-3 font-serif">Perfect for Every Occasion</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              Perfect for festivals, pujas, weddings, or chai-time, bringing the taste of home...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
