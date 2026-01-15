import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Users, Heart, Music, Book, Sun, Anchor } from 'lucide-react';

const Ministries = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.from('.ministry-card', {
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

    const ministries = [
        { name: "Youth Ministry", icon: <Sun className="w-12 h-12" />, desc: "Raising the next generation of leaders." },
        { name: "Women's Ministry", icon: <Heart className="w-12 h-12" />, desc: "Empowering women to serve and lead." },
        { name: "Men's Fellowship", icon: <Anchor className="w-12 h-12" />, desc: "Iron sharpening iron." },
        { name: "Music Ministry", icon: <Music className="w-12 h-12" />, desc: "Worshipping in spirit and truth." },
        { name: "Bible Study", icon: <Book className="w-12 h-12" />, desc: "Deepening our understanding of the Word." },
        { name: "Outreach", icon: <Users className="w-12 h-12" />, desc: "Touching lives in our community." },
    ];

    return (
        <div ref={containerRef} className="pt-32 pb-24 min-h-screen bg-neutral-light">
            <div className="text-center mb-20 px-4">
                <h1 className="text-5xl md:text-6xl font-black uppercase text-secondary mb-6">Our Ministries</h1>
                <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
                    Serving God, serving each other, and serving our community with purpose and passion.
                </p>
            </div>

            <div className="container-boxed">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {ministries.map((min, idx) => (
                        <div key={idx} className="ministry-card group bg-white p-10 shadow-xl hover:shadow-2xl transition-all duration-500 border-t-4 border-transparent hover:border-accent relative overflow-hidden">
                            {/* Background Glow */}
                            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity duration-700 transform translate-x-10 -translate-y-10">
                                <div className="text-accent scale-[3]">
                                    {min.icon}
                                </div>
                            </div>
                            
                            <div className="mb-8 w-16 h-16 flex items-center justify-center text-accent bg-neutral-light rounded-full group-hover:bg-accent group-hover:text-white transition-all duration-500">
                                {min.icon}
                            </div>
                            <h3 className="text-2xl font-black text-secondary uppercase mb-4 group-hover:text-accent transition-colors">{min.name}</h3>
                            <p className="text-gray-500 leading-relaxed font-light mb-8">{min.desc}</p>
                            
                            <div className="flex items-center text-accent font-bold text-sm uppercase tracking-widest transform translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                Learn More <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Ministries;
