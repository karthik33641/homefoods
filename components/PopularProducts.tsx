import React from 'react';

const snacks = [
  { id: 1, img: '/images/snacks/mixture.png', title: 'Premium Mixture' },
  { id: 2, img: '/images/snacks/ribbon-pakoda.png', title: 'Ribbon Pakoda' },
  { id: 3, img: '/images/snacks/murukku.png', title: 'Murukku Special' },
  { id: 4, img: '/images/snacks/boondi.png', title: 'Kara Boondi' },
  { id: 5, img: '/images/snacks/sev.png', title: 'Savoury Sev' },
];

const PopularProducts: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative border-2 border-dashed border-[#4CAF50] rounded-[32px] pt-6 pb-6 px-4 md:px-8 bg-white shadow-sm">
        {/* Title positioned on the border */}
        <h2 className="absolute -top-[16px] left-8 bg-white px-4 text-lg md:text-xl font-bold text-[#1C1917] font-sans">
          The Most Popular Products
        </h2>

        <div className="flex overflow-hidden">
          <div className="flex animate-scroll-left space-x-6 min-w-full py-4">
            {[...snacks, ...snacks].map((snack, index) => (
              <div
                key={`${snack.id}-${index}`}
                className="flex-shrink-0 w-48 md:w-56 bg-[#F9FAFB] rounded-2xl p-4 flex flex-col items-center justify-center relative group hover:shadow-md transition-all duration-300"
              >
                {/* Mandala / Floral pattern ring around image */}
                <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity">
                    <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow text-amber-600">
                      <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                      {[...Array(12)].map((_, i) => (
                        <g key={i} transform={`rotate(${i * 30} 50 50)`}>
                          <path d="M50 2 L52 10 L48 10 Z" fill="currentColor" />
                          <circle cx="50" cy="15" r="1.5" fill="currentColor" />
                        </g>
                      ))}
                      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.2" />
                    </svg>
                  </div>

                  {/* Circular Product Image */}
                  <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border-[4px] border-white overflow-hidden shadow-lg z-10 transform group-hover:scale-105 transition-transform duration-500">
                    <img
                      src={snack.img}
                      alt={snack.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <h3 className="mt-2 font-bold text-stone-800 text-center font-serif text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  {snack.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-left {
          animation: scroll-left 20s linear infinite;
        }
        .animate-spin-slow {
          animation: spin 60s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-scroll-left:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default PopularProducts;
