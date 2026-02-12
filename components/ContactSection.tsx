import React from 'react';
import { Phone, Mail, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

const ContactSection: React.FC = () => {
    return (
        <div className="w-full py-10 bg-white" id="contact">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-stone-900">Get In Touch</h2>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row shadow-2xl rounded-3xl overflow-hidden min-h-[500px]">

                    {/* Left Panel: Contact Details */}
                    <div className="lg:w-2/5 bg-[#3E1C0A] text-white p-6 md:p-8 relative overflow-hidden">
                        {/* Decorative Content */}
                        <div className="relative z-10 space-y-6">
                            <div>
                                <h3 className="text-xl font-bold mb-4 text-white">Contact Details</h3>

                                <div className="space-y-3 text-sm text-stone-300">
                                    <div>
                                        <span className="font-bold text-white block mb-0.5">Office Address: <span className="font-normal text-stone-300">Veehan Foods & Bevrages</span></span>
                                        <p>Flat No.- D, No 24-7-191/2, Magunta Layout,</p>
                                        <p>Buja Buja Nellore (Rural), Nellore,</p>
                                        <p>SPSR Nellore, Andhra Pradesh-524003</p>
                                    </div>

                                    <div>
                                        <span className="font-bold text-white block mb-0.5">Manufacturing Unit: <span className="font-normal text-stone-300">Veehan Foods & Bevrages</span></span>
                                        <p>Flat No.- D, No 24-7-191/2, Magunta Layout,</p>
                                        <p>Buja Buja Nellore (Rural), Nellore,</p>
                                        <p>SPSR Nellore, Andhra Pradesh-524003</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {/* Franchise Phone */}
                                <div className="flex items-start space-x-3">
                                    <div className="w-8 h-8 rounded-full bg-[#E8A576] flex items-center justify-center shrink-0 text-[#3E1C0A]">
                                        <Phone size={16} fill="currentColor" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-stone-300 font-medium">For Franchise</p>
                                        <p className="text-lg font-bold">+91 9121310000</p>
                                    </div>
                                </div>

                                {/* Sales Phone */}
                                <div className="flex items-start space-x-3">
                                    <div className="w-8 h-8 rounded-full bg-[#E8A576] flex items-center justify-center shrink-0 text-[#3E1C0A]">
                                        <Phone size={16} fill="currentColor" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-stone-300 font-medium">For Sales & Support</p>
                                        <p className="text-lg font-bold">+91 9121310000</p>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="flex items-start space-x-3">
                                    <div className="w-8 h-8 rounded-full bg-[#E8A576] flex items-center justify-center shrink-0 text-[#3E1C0A]">
                                        <Mail size={16} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-stone-300 font-medium">Enquiry/Careers</p>
                                        <p className="text-base font-bold">info@purehomefoods.in</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Share */}
                            <div>
                                <p className="font-bold mb-2 text-white text-sm">Social Share:</p>
                                <div className="flex space-x-2">
                                    <a href="#" className="w-7 h-7 border border-white/30 flex items-center justify-center rounded hover:bg-white hover:text-[#3E1C0A] transition-colors"><Facebook size={14} /></a>
                                    <a href="#" className="w-7 h-7 border border-white/30 flex items-center justify-center rounded hover:bg-white hover:text-[#3E1C0A] transition-colors"><Instagram size={14} /></a>
                                    <a href="#" className="w-7 h-7 border border-white/30 flex items-center justify-center rounded hover:bg-white hover:text-[#3E1C0A] transition-colors"><Youtube size={14} /></a>
                                    <a href="#" className="w-7 h-7 border border-white/30 flex items-center justify-center rounded hover:bg-white hover:text-[#3E1C0A] transition-colors"><Twitter size={14} /></a>
                                </div>
                            </div>
                        </div>

                        {/* Decorative background circles */}
                        <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-56 h-56 bg-[#EAD6C0] rounded-full opacity-100 z-0"></div>
                        <div className="absolute bottom-[10%] right-[30%] w-16 h-16 bg-[#E8A576] rounded-full z-0"></div>
                    </div>

                    {/* Right Panel: Form */}
                    <div className="lg:w-3/5 bg-white p-6 md:p-8">
                        <h3 className="text-xl font-bold text-stone-900 mb-6">Need Help? Send Message</h3>

                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-stone-600 mb-1">First Name</label>
                                    <input type="text" placeholder="First Name" className="w-full border-b border-stone-300 py-1.5 focus:outline-none focus:border-[#59B52F] text-stone-800 placeholder-stone-400 text-sm" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-stone-600 mb-1">Last Name</label>
                                    <input type="text" placeholder="Last Name" className="w-full border-b border-stone-300 py-1.5 focus:outline-none focus:border-[#59B52F] text-stone-800 placeholder-stone-400 text-sm" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-stone-600 mb-1">Email</label>
                                    <input type="email" placeholder="You email" className="w-full border-b border-stone-300 py-1.5 focus:outline-none focus:border-[#59B52F] text-stone-800 placeholder-stone-400 text-sm" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-stone-600 mb-1">Phone</label>
                                    <input type="tel" placeholder="Your phone" className="w-full border-b border-stone-300 py-1.5 focus:outline-none focus:border-[#59B52F] text-stone-800 placeholder-stone-400 text-sm" />
                                </div>
                            </div>

                            {/* Checkboxes */}
                            <div className="flex flex-wrap gap-4 pt-1">
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input type="checkbox" className="w-3.5 h-3.5 text-[#59B52F] border-stone-300 rounded focus:ring-[#59B52F]" />
                                    <span className="text-xs font-semibold text-stone-700">For Franchise</span>
                                </label>
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input type="checkbox" className="w-3.5 h-3.5 text-[#59B52F] border-stone-300 rounded focus:ring-[#59B52F]" />
                                    <span className="text-xs font-semibold text-stone-700">Customer Service</span>
                                </label>
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input type="checkbox" className="w-3.5 h-3.5 text-[#59B52F] border-stone-300 rounded focus:ring-[#59B52F]" />
                                    <span className="text-xs font-semibold text-stone-700">Others Service</span>
                                </label>
                            </div>

                            <div className="pt-1">
                                <label className="block text-xs font-semibold text-stone-600 mb-1">Messages</label>
                                <textarea rows={3} placeholder="Write your message" className="w-full border-b border-stone-300 py-1.5 focus:outline-none focus:border-[#59B52F] text-stone-800 placeholder-stone-400 resize-none text-sm"></textarea>
                            </div>

                            <div className="pt-2">
                                <button type="button" className="px-6 py-2.5 bg-[#6CC04A] hover:bg-[#5daf3e] text-white font-bold rounded shadow-md transition-colors text-sm">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactSection;
