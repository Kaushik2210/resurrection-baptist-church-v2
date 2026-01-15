import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Clock, Calendar, MapPin, ArrowRight, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const containerRef = useRef(null);
  const heroRef = useRef(null);

  useGSAP(() => {
    // Parallax Hero
    gsap.to(heroRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    // Text Reveal
    const tl = gsap.timeline();
    tl.from('.hero-text-reveal', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 0.5
    });

    // Content Fade Ins
    gsap.utils.toArray('.fade-up').forEach(elem => {
        gsap.from(elem, {
            scrollTrigger: {
                trigger: elem,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power2.out'
        });
    });

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="overflow-hidden bg-cream">
      
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center text-white overflow-hidden">
        <div 
          ref={heroRef}
          className="absolute inset-0 bg-cover bg-center z-0 scale-110"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
            filter: 'brightness(0.4) saturate(1.1)'
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
            <span className="hero-text-reveal block text-accent uppercase tracking-[0.3em] text-xs md:text-sm lg:text-base mb-4 md:mb-6 font-bold">
                Welcome Home
            </span>
            <h1 className="hero-text-reveal text-4xl md:text-6xl lg:text-8xl font-serif font-bold mb-6 md:mb-8 leading-tight">
                Faith. Hope.<br/>
                <span className="text-accent italic">Resurrection.</span>
            </h1>
            <p className="hero-text-reveal text-lg md:text-xl text-gray-300 font-light mb-10 max-w-2xl mx-auto leading-relaxed">
                A community of believers dedicated to walking in divine authority and transforming lives through the power of the Gospel.
            </p>
            <div className="hero-text-reveal flex flex-col md:flex-row items-center justify-center gap-4">
                <Link to="/sermons" className="bg-accent text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-accent transition-all transform hover:-translate-y-1 shadow-lg shadow-accent/20">
                    Watch Latest Sermon
                </Link>
                <Link to="/contact" className="px-8 py-4 rounded-full font-bold uppercase tracking-wider border border-white/30 hover:bg-white hover:text-primary transition-all backdrop-blur-sm">
                    Plan Your Visit
                </Link>
            </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50">
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-white to-transparent"></div>
        </div>
      </div>

      {/* Info Cards - Negative Margin Overlay */}
      <div className="relative z-20 container-boxed -mt-24 mb-24">
        <div className="grid md:grid-cols-3 gap-0 shadow-2xl">
            {/* Service Times */}
            <div className="fade-up bg-white p-10 text-center border-b-4 border-accent hover:border-b-8 transition-all duration-300 group">
                <div className="inline-block p-4 border-2 border-accent rounded-full mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                    <Clock className="w-8 h-8 text-accent group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary uppercase">Service Times</h3>
                <p className="text-gray-500 mb-6">Join us for worship and word.</p>
                <ul className="text-sm font-bold text-gray-700 space-y-3">
                    <li className="flex justify-center border-b border-gray-100 pb-2">SUNDAY - 9:00 AM</li>
                    <li className="flex justify-center border-b border-gray-100 pb-2">WEDNESDAY - 6:00 PM</li>
                </ul>
            </div>
            
            {/* Location - Dark Center Card */}
            <div className="fade-up bg-secondary p-10 text-center text-white transform md:-translate-y-4 shadow-xl z-20 border-b-4 border-primary">
                <div className="inline-block p-4 border-2 border-white rounded-full mb-6">
                    <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase">Our Location</h3>
                <p className="text-gray-400 mb-8 px-4">123 Church Avenue, City, State.<br/>In the heart of the community.</p>
                <a href="#" className="inline-flex items-center justify-center bg-accent text-white px-8 py-3 rounded uppercase font-bold text-xs tracking-widest hover:bg-white hover:text-accent transition-colors">
                    Get Directions
                </a>
            </div>

            {/* Upcoming Events */}
            <div className="fade-up bg-white p-10 text-center border-b-4 border-accent hover:border-b-8 transition-all duration-300 group">
                <div className="inline-block p-4 border-2 border-accent rounded-full mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                    <Calendar className="w-8 h-8 text-accent group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary uppercase">What's On</h3>
                <p className="text-gray-500 mb-6">Events this week.</p>
                <div className="space-y-4 text-left">
                    <div className="flex items-center gap-4 group/item cursor-pointer hover:bg-neutral-light p-2 rounded">
                        <div className="text-center w-12">
                            <span className="block text-xl font-black text-secondary">15</span>
                            <span className="block text-[10px] font-bold text-accent">JAN</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-primary group-hover/item:text-accent transition-colors text-sm uppercase">Choir Rehearsal</h4>
                            <p className="text-xs text-secondary-light">6:00 PM - Main Hall</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-4 group/item cursor-pointer hover:bg-neutral-light p-2 rounded">
                        <div className="text-center w-12">
                            <span className="block text-xl font-black text-secondary">20</span>
                            <span className="block text-[10px] font-bold text-accent">JAN</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-primary group-hover/item:text-accent transition-colors text-sm uppercase">Youth Night</h4>
                            <p className="text-xs text-secondary-light">5:00 PM - Youth Center</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Featured Verse */}
      <div className="fade-up bg-neutral-light py-24 relative overflow-hidden">
        <div className="container-boxed text-center relative z-10">
            <span className="text-accent uppercase tracking-widest font-bold text-sm mb-6 block">Verse of the Day</span>
            <blockquote className="font-sans text-4xl md:text-5xl font-black uppercase text-primary mb-8 leading-tight">
                "For I know the plans I have for you..."
            </blockquote>
            <p className="text-secondary-light text-xl italic max-w-2xl mx-auto mb-6">
                plans to prosper you and not to harm you, plans to give you hope and a future.
            </p>
            <cite className="text-accent font-bold uppercase tracking-widest">- Jeremiah 29:11</cite>
        </div>
      </div>

      {/* Latest Sermon Teaser */}
      <div className="fade-up py-24 bg-primary text-white relative">
        <div className="container-boxed relative z-10 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
                <span className="bg-accent text-white px-3 py-1 text-xs font-bold uppercase tracking-widest rounded mb-6 inline-block">Latest Message</span>
                <h3 className="text-4xl md:text-5xl font-black uppercase mb-6 leading-none">Walking in Divine Authority</h3>
                <p className="text-white/80 mb-8 max-w-lg leading-relaxed text-lg font-light">
                    Discover how to step into the authority God has given you. Join Pastor John Doe as he unpacks the scriptures.
                </p>
                <Link to="/sermons" className="inline-flex items-center border-2 border-white text-white px-8 py-3 uppercase font-bold text-sm tracking-widest hover:bg-white hover:text-primary transition-colors">
                    <PlayCircle className="w-5 h-5 mr-3" /> Watch Now
                </Link>
            </div>
            <div className="flex-1 w-full max-w-lg">
                <div className="aspect-video bg-black/30 shadow-2xl border-4 border-white/20 flex items-center justify-center group cursor-pointer hover:border-accent transition-colors">
                    <PlayCircle className="w-20 h-20 text-white group-hover:text-accent group-hover:scale-110 transition-all duration-300" />
                </div>
            </div>
        </div>
      </div>

    </div>
  );
};

export default Home;
