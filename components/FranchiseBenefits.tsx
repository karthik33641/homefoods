
import React from 'react';
import { ThumbsUp, Briefcase, Play } from 'lucide-react';

const benefits = [
  {
    title: "Low Investment @ 3,50,000",
    description: "A one-time investment to start your own successful snacks business.",
    position: "left-top"
  },
  {
    title: "Profit Margin: 30% on Sales",
    description: "Enjoy high returns with great demand for traditional, preservative-free snacks.",
    position: "left-middle"
  },
  {
    title: "Shop Rent Support:",
    description: "₹12,000 for Tier-I cities, ₹10,000 for Tier-II cities & district HQs, ₹8,000 for Mandal-level locations. We help ease your operational costs by covering part of your rent.",
    position: "left-bottom"
  },
  {
    title: "Employee Salary Assistance: ₹8,000 per month",
    description: "Financial aid to support staff salaries and smooth business operations.",
    position: "right-top"
  },
  {
    title: "Marketing Support:",
    description: "We take care of your marketing with promotions, branding, and local marketing strategies to boost your sales and visibility.",
    position: "right-middle"
  },
  {
    title: "Rate of Interest: 24% per annum",
    description: "Earn additional returns on your investment. & Recover your investment quickly ROI within 8 Months and start earning profits.",
    position: "right-bottom"
  }
];

const FranchiseBenefits: React.FC = () => {
  return (
    <div className="relative py-8 overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(circle at 20% 30%, rgba(234, 179, 8, 0.03) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(168, 85, 247, 0.02) 0%, transparent 50%),
          radial-gradient(circle at 40% 80%, rgba(251, 146, 60, 0.03) 0%, transparent 50%),
          radial-gradient(circle at 90% 20%, rgba(34, 197, 94, 0.02) 0%, transparent 50%),
          repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255, 255, 255, 0.03) 35px, rgba(255, 255, 255, 0.03) 70px),
          repeating-linear-gradient(-45deg, transparent, transparent 35px, rgba(234, 179, 8, 0.02) 35px, rgba(234, 179, 8, 0.02) 70px)
        `,
        backgroundSize: '100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%'
      }}>
      {/* Decorative overlay elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-orange-200/20 to-transparent rounded-full blur-2xl"></div>
        <div className="absolute top-20 right-20 w-40 h-40 bg-gradient-to-br from-green-200/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-gradient-to-br from-yellow-200/20 to-transparent rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 right-1/3 w-28 h-28 bg-gradient-to-br from-purple-200/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Wavy/Cloudy Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-white opacity-40 blur-3xl rounded-[100%] -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-white opacity-40 blur-3xl rounded-[100%] translate-y-1/2"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8">
          <div className="inline-block bg-[#D1E7C4] px-4 py-1 rounded-full text-xs font-bold text-stone-800 mb-2 uppercase tracking-wider">
            Why Choose Pure Home Foods?
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-stone-900 max-w-3xl mx-auto leading-tight">
            Are you passionate about bringing authentic Indian snacks to more people?
          </h2>
        </div>

        <div className="relative">
          {/* Desktop 3-Column Layout */}
          <div className="hidden lg:grid grid-cols-3 gap-4 xl:gap-12 items-center">
            {/* Left Column Cards */}
            <div className="flex flex-col space-y-16 py-12">
              {benefits.filter(b => b.position.startsWith('left')).map((benefit, idx) => (
                <div key={`left-${idx}`} className="w-full max-w-[280px] ml-auto">
                  <div className="relative bg-white p-5 pt-8 rounded-2xl shadow-lg border border-stone-50 hover:shadow-xl transition-all hover:-translate-y-1 cursor-default group">
                    {/* Floating Badge Icon - Left Side for Left Column usually, or varies. Reference showed zigzag? User said "exactly same as this". Reference has icons:
                       Top Left: Top-Right corner of card? No, Reference shows Left Col icons on Top-Left of card? Actually looks like floating above.
                       Let's stick to the previous logic: Icon matches alignment.
                       Actually, let's put icons on the SIDE facing the image? Or consistent?
                       Reference: Top-Left Card -> Icon Top-Center. Middle-Left -> Icon Top-Left. Bottom-Left -> Icon Top-Right. 
                       Let's just stick to a consistent "Top Left" or "Top Right" or dynamic.
                       Let's keep the isIconRight logic but map it simpler:
                       Left Bottom: Right. Others: Left.
                    */}
                    <div className={`absolute -top-6 ${benefit.position === 'left-bottom' ? 'right-6' : 'left-6'} w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center border border-stone-100 z-10`}>
                      <ThumbsUp size={20} className="text-[#59B52F]" />
                    </div>
                    <h3 className="text-base font-bold text-stone-900 mb-2 leading-tight">{benefit.title}</h3>
                    <p className="text-stone-500 text-xs leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Column - Store Image */}
            <div className="flex justify-center z-20">
              <div className="w-[280px] md:w-[320px] aspect-[4/5] bg-transparent relative flex items-center justify-center">
                <img
                  src="/images/franchise-store-new.jpg"
                  alt="Pure Store Model"
                  className="w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 rounded-[40px] overflow-hidden"
                />
              </div>
            </div>

            {/* Right Column Cards */}
            <div className="flex flex-col space-y-16 py-12">
              {benefits.filter(b => b.position.startsWith('right')).map((benefit, idx) => (
                <div key={`right-${idx}`} className="w-full max-w-[280px] mr-auto">
                  <div className="relative bg-white p-5 pt-8 rounded-2xl shadow-lg border border-stone-50 hover:shadow-xl transition-all hover:-translate-y-1 cursor-default group">
                    {/* Icon Logic: Right Bottom -> Left? Or just consistent? 
                        Let's stick to default Left unless specified. Reference image shows Right Col icons mostly Top-Left.
                    */}
                    <div className="absolute -top-6 left-6 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center border border-stone-100 z-10">
                      <ThumbsUp size={20} className="text-[#59B52F]" />
                    </div>
                    <h3 className="text-base font-bold text-stone-900 mb-2 leading-tight">{benefit.title}</h3>
                    <p className="text-stone-500 text-xs leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Grid Layout - unchanged structure but ensured visibility */}
          <div className="lg:hidden mt-6 grid gap-4 w-full">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl shadow-md border border-stone-100">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                    <ThumbsUp size={18} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-stone-900 mb-1 leading-tight">{benefit.title}</h3>
                    <p className="text-stone-500 text-xs leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 text-base md:text-lg font-bold text-stone-800">
            <div className="bg-[#4D2413] p-1.5 rounded-lg text-white">
              <Briefcase size={18} />
            </div>
            <span>Low risk, high rewards—Join the Pure Home Foods family today!</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FranchiseBenefits;
