import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IdentityProtection from './components/IdentityProtection';
import Programs from './components/Programs';
import ImpactStats from './components/ImpactStats';
import DonateSection from './components/DonateSection';
import ApplyForm from './components/ApplyForm';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans antialiased text-slate-800 bg-white selection:bg-knf-gold selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <IdentityProtection />
        <Programs />
        <ImpactStats />
        {/* Success Stories Placeholder */}
        <section className="py-20 bg-knf-light">
           <div className="container mx-auto px-4 text-center">
             <h2 className="text-3xl font-bold text-knf-blue mb-12">Stories of Hope</h2>
             <div className="grid md:grid-cols-2 gap-8">
               <div className="bg-white p-8 rounded-2xl shadow-sm text-left border-l-4 border-knf-teal">
                 <p className="italic text-gray-600 mb-6 text-lg">"After my husband passed away, I didn't know how to feed my three children. KNF's ration bag appears at my door every month like a miracle. Nobody knows my situation, and my children go to school with their heads held high."</p>
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                     <img src="https://picsum.photos/seed/widow/200/200" className="w-full h-full object-cover blur-sm opacity-50" alt="Anonymous" />
                   </div>
                   <div>
                     <div className="font-bold text-gray-800">Widow from Lahore</div>
                     <div className="text-xs text-knf-teal">Identity Protected</div>
                   </div>
                 </div>
               </div>
               <div className="bg-white p-8 rounded-2xl shadow-sm text-left border-l-4 border-knf-gold">
                 <p className="italic text-gray-600 mb-6 text-lg">"I needed urgent surgery but had no money. KNF paid the hospital directly. I never had to beg anyone. They treated me with so much respect."</p>
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                     <img src="https://picsum.photos/seed/medical/200/200" className="w-full h-full object-cover blur-sm opacity-50" alt="Anonymous" />
                   </div>
                   <div>
                     <div className="font-bold text-gray-800">Laborer from Multan</div>
                     <div className="text-xs text-knf-gold">Identity Protected</div>
                   </div>
                 </div>
               </div>
             </div>
           </div>
        </section>
        <DonateSection />
        <ApplyForm />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

export default App;
