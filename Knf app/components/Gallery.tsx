import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { id: 1, src: 'https://picsum.photos/id/400/600/400', caption: 'Ration Prep' },
    { id: 2, src: 'https://picsum.photos/id/349/600/400', caption: 'Medical Camp' },
    { id: 3, src: 'https://picsum.photos/id/238/600/800', caption: 'Distribution' }, // Portrait
    { id: 4, src: 'https://picsum.photos/id/111/600/400', caption: 'Village Visit' },
    { id: 5, src: 'https://picsum.photos/id/191/600/400', caption: 'Education' },
  ];

  return (
    <section id="gallery" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
           <h2 className="text-4xl font-bold text-knf-blue mb-4">Our Work in the Field</h2>
           <p className="text-gray-500 max-w-2xl mx-auto">Glimpses of our volunteers serving across Pakistan. Note: Faces are blurred to protect the dignity of our beneficiaries.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
           {/* Specific Grid Layout */}
           <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-xl">
             <img src={images[0].src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={images[0].caption} />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-bold text-lg">{images[0].caption}</span>
             </div>
           </div>

           <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-xl">
             <img src={images[1].src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 blur-[2px]" alt={images[1].caption} />
              <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-md px-2 py-1 rounded text-xs text-white">Privacy Enabled</div>
           </div>

           <div className="md:col-span-1 md:row-span-2 relative group overflow-hidden rounded-xl">
             <img src={images[2].src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={images[2].caption} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-bold text-lg">{images[2].caption}</span>
             </div>
           </div>

           <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-xl">
             <img src={images[3].src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 blur-[2px]" alt={images[3].caption} />
           </div>
           
           <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-xl">
             <img src={images[4].src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={images[4].caption} />
           </div>

        </div>
      </div>
    </section>
  );
};

export default Gallery;
