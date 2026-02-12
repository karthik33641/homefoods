
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PopularProducts from './components/PopularProducts';
import FranchiseSection from './components/FranchiseSection';
import About from './components/About';
import Products from './components/Products';
import FranchiseBenefits from './components/FranchiseBenefits';
import ContactSection from './components/ContactSection';


const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Navbar />
      <main className="flex-grow overflow-x-hidden">
        <section id="home">
          <Hero />
        </section>

        {/* Section 2: About Section */}
        <section id="about" className="py-24 bg-white">
          <About />
        </section>

        {/* Section 3: Franchise Opportunity Overview */}
        <section id="franchise" className="py-16 bg-stone-50 overflow-hidden">
          <FranchiseSection />
        </section>

        {/* Section 4: Popular Products Scroll */}
        <section className="py-16 bg-white overflow-hidden border-b border-stone-100">
          <PopularProducts />
        </section>

        {/* Section 5: Detailed Franchise Benefits (Why Choose Us) */}
        <section className="bg-white">
          <FranchiseBenefits />
        </section>

        {/* Section 6: Grid of Products */}
        <section id="products" className="py-24 bg-stone-50">
          <Products />
        </section>

        {/* Section 7: Contact Section */}
        <section className="bg-white">
          <ContactSection />
        </section>
      </main>
    </div>
  );
};

export default App;
