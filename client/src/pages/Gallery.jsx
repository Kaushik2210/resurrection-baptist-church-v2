import { useState, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ZoomIn, X } from 'lucide-react';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const containerRef = useRef(null);

    const images = [
        { src: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1200", size: "large", caption: "Sunday Worship Experience" },
        { src: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=800", size: "small", caption: "Community Outreach Day" },
        { src: "https://images.unsplash.com/photo-1512406983020-f5a1bb271b12?w=800", size: "tall", caption: "Christmas Candlelight Service" },
        { src: "https://images.unsplash.com/photo-1510590337019-5ef2d3977e2e?w=800", size: "small", caption: "Youth Summer Camp" },
        { src: "https://images.unsplash.com/photo-1478147427282-58a87a120781?w=1200", size: "wide", caption: "Annual Baptism Sunday" },
        { src: "https://images.unsplash.com/photo-1601142634808-38923eb7c560?w=800", size: "small", caption: "Choir Rehearsal" },
        { src: "https://images.unsplash.com/photo-1543269664-56d93c06253c?w=800", size: "tall", caption: "Prayer Night" },
        { src: "https://images.unsplash.com/photo-1507692049790-de58293a4697?w=800", size: "small", caption: "Bible Study Group" },
    ];

    useGSAP(() => {
        gsap.from('.gallery-item', {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 80%'
            }
        });
    }, { scope: containerRef });

    const openLightbox = (img) => {
        setSelectedImage(img);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setSelectedImage(null);
        document.body.style.overflow = 'auto';
    };

    return (
        <div ref={containerRef} className="pt-32 pb-24 min-h-screen bg-neutral-light">
            <div className="container-boxed">
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-6xl font-black uppercase text-secondary mb-6">Life at Resurrection</h1>
                    <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
                        Capturing moments of grace, fellowship, and joy within our family.
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[250px] gap-6">
                    {images.map((img, idx) => (
                        <div 
                            key={idx} 
                            onClick={() => openLightbox(img)}
                            className={`gallery-item relative group overflow-hidden shadow-lg cursor-pointer transform hover:-translate-y-1 transition-all duration-300
                                ${img.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''}
                                ${img.size === 'tall' ? 'md:row-span-2' : ''}
                                ${img.size === 'wide' ? 'md:col-span-2' : ''}
                            `}
                        >
                            <img 
                                src={img.src} 
                                alt={img.caption}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                                <div className="text-center text-white transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 backdrop-blur-md border border-white/30">
                                        <ZoomIn className="w-6 h-6" />
                                    </div>
                                    <p className="font-bold uppercase tracking-widest text-sm">{img.caption}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-300" onClick={closeLightbox}>
                    <button 
                        onClick={closeLightbox}
                        className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
                    >
                        <X className="w-10 h-10" />
                    </button>
                    
                    <div className="max-w-5xl max-h-[85vh] relative rounded-sm overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <img 
                            src={selectedImage.src} 
                            alt={selectedImage.caption}
                            className="w-full h-full object-contain max-h-[85vh]"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent text-white">
                            <h3 className="text-2xl font-bold uppercase tracking-wide">{selectedImage.caption}</h3>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Gallery;
