import React from 'react';
import { ArrowRight, Hand } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Left Side: Traditional Sketch and Quote Box */}
        <div className="relative pb-12 pr-6"> {/* Added padding to make space for the overlapping card if it extends out, or just as a container */}
          <div className="rounded-2xl overflow-hidden">
            {/* Main sketch image - using uploaded pencil sketch */}
            <img
              src="/about-image.jpg"
              alt="Traditional Cooking Sketch"
              className="w-full h-auto block"
            />
          </div>

          {/* Green Quote Box - Overlapping bottom right, smaller size */}
          <div className="absolute bottom-0 right-0 bg-[#74B658] text-white p-5 rounded-tl-3xl rounded-br-2xl shadow-xl border-[3px] border-white max-w-[260px] md:max-w-[300px]">
            <p className="text-base font-serif italic leading-relaxed mb-3">
              "Bringing tradition to your table—<br />
              Pure Home Foods delivers authentic taste, quality, and heritage in every bite!"
            </p>
            <div className="flex items-center space-x-2 justify-end">
              <div className="w-6 h-[1px] bg-white/60"></div>
              <span className="font-bold tracking-widest text-[10px] uppercase">GHF</span>
            </div>
          </div>
        </div>

        {/* Right Side: Header and Detailed Content */}
        <div className="pt-12 lg:pt-0">
          {/* Header with Orange Arrow */}
          <div className="flex items-center space-x-3 mb-4 group">
            <span className="text-stone-500 font-bold text-sm font-serif italic whitespace-nowrap">Pure Home Foods</span>
            <div className="flex items-center flex-grow max-w-[60px]">
              <div className="h-[2px] bg-orange-500 w-full relative">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] border-l-orange-500"></div>
              </div>
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-[#1C1917] font-sans mb-6 leading-tight">
            Home Made Authentic <br /> Traditional Sweets & Savouries
          </h2>

          <p className="text-stone-600 leading-relaxed mb-4 text-[15px] md:text-base text-justify">
            Pure Home Foods is a celebration of India’s rich culinary heritage, born from a passion for preserving time-honored traditions. With a commitment to authenticity, we craft high-quality sweets and savories using pure, natural ingredients and traditional methods—free from artificial preservatives or additives. Each bite reflects the warmth of home cooking, bringing to life flavors passed down through generations. From crispy, golden murukkus to melt-in-your-mouth laddus, our collection is a tribute to the artistry of Indian snacks. Join us on this flavorful journey and experience the true essence of tradition in every bite.
          </p>
        </div>
      </div>

      {/* Cards Section - Full Width Row */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
        {/* Our Mission Card */}
        <div className="bg-[#F9FAFB] p-6 rounded-2xl border border-stone-100 hover:shadow-md transition-all">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-full bg-[#FEF5ED] flex items-center justify-center mr-4">
              <Hand className="text-[#74B658] fill-current" size={24} />
            </div>
            <h3 className="text-xl font-bold text-stone-900">Our Mission</h3>
          </div>
          <p className="text-stone-500 text-sm leading-relaxed text-justify">
            To preserve and promote India's rich culinary heritage by providing high-quality, traditionally made sweets and savories.
          </p>
        </div>

        {/* Our Vision Card */}
        <div className="bg-[#F9FAFB] p-6 rounded-2xl border border-stone-100 hover:shadow-md transition-all">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-full bg-[#FEF5ED] flex items-center justify-center mr-4">
              <Hand className="text-[#74B658] fill-current" size={24} />
            </div>
            <h3 className="text-xl font-bold text-stone-900">Our Vision</h3>
          </div>
          <p className="text-stone-500 text-sm leading-relaxed text-justify">
            To be a leading name in traditional Indian snacks, empowering aspiring entrepreneurs through our innovative FICO model.
          </p>
        </div>

        {/* Our Values Card */}
        <div className="bg-[#F9FAFB] p-6 rounded-2xl border border-stone-100 hover:shadow-md transition-all">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-full bg-[#FEF5ED] flex items-center justify-center mr-4">
              <Hand className="text-[#74B658] fill-current" size={24} />
            </div>
            <h3 className="text-xl font-bold text-stone-900">Our Values</h3>
          </div>
          <p className="text-stone-500 text-sm leading-relaxed text-justify">
            Integrity, authenticity, and quality are at the heart of everything we do, ensuring trust in every purchase.
          </p>
        </div>

        {/* Our Tradition Card */}
        <div className="bg-[#F9FAFB] p-6 rounded-2xl border border-stone-100 hover:shadow-md transition-all relative overflow-hidden group">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-full bg-[#FEF5ED] flex items-center justify-center mr-4">
              <Hand className="text-[#74B658] fill-current" size={24} />
            </div>
            <h3 className="text-xl font-bold text-stone-900">Our Tradition</h3>
          </div>
          <p className="text-stone-500 text-sm leading-relaxed text-justify">
            Passing down time-honored recipes from generations to keep the taste of home alive for everyone.
          </p>
          {/* Decorative Element matching the screenshot bottom right */}
          <div className="flex justify-end mt-2">
            <img src="https://cdn-icons-png.flaticon.com/512/3081/3081840.png" className="w-12 h-12 opacity-20 grayscale" alt="decoration" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
