import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const About = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from('.anim-section', {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.3,
      ease: 'power2.out'
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="pt-32 pb-24 min-h-screen bg-neutral-light">
      <div className="container-boxed">
        
        {/* History Section */}
        <section className="anim-section mb-20 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-black uppercase text-secondary mb-6 inline-block border-b-4 border-accent pb-2">
            Our History
          </h1>
          <div className="prose prose-lg text-gray-500 font-light leading-relaxed">
            <p className="mb-6">
              Resurrection Baptist Church began in [Year] with a small group of believers gathering in a living room, united by a vision to bring hope to their community. Over the decades, God has faithfully grown our congregation, allowing us to touch thousands of lives through worship, outreach, and discipleship.
            </p>
            <p>
              From our humble beginnings to our current sanctuary, every brick represents a testimony of God's provision. We remain committed to the same biblical principles that our founders cherished: preaching the Gospel, loving our neighbors, and standing firm in faith.
            </p>
          </div>
        </section>

        {/* Pastor Section */}
        <section className="anim-section bg-white p-8 md:p-12 shadow-xl border-t-4 border-accent hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/3 relative group">
            <div className="absolute inset-0 bg-primary/20 transform translate-x-2 translate-y-2 transition-transform group-hover:translate-x-4 group-hover:translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1544776193-352d25ca82cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Pastor" 
              className="w-full h-auto shadow-md grayscale group-hover:grayscale-0 transition-all duration-500 relative z-10"
            />
          </div>
          <div className="w-full md:w-2/3">
            <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-2">Lead Pastor</h2>
            <h3 className="text-3xl font-black uppercase text-secondary mb-4">Rev. John Doe & Family</h3>
            <p className="text-gray-500 mb-6 font-light leading-relaxed">
              Pastor John has served RBC for over 15 years. With a heart for evangelism and a passion for teaching, he leads our church with wisdom and grace. He is married to Jane, and together they have three wonderful children.
            </p>
            <blockquote className="italic text-primary border-l-4 border-accent pl-6 py-2 text-lg bg-neutral-light">
              "My desire is to see every member of this church walk in the fullness of their God-given potential."
            </blockquote>
          </div>
        </section>

        {/* Beliefs Section (Accordion) */}
        <section className="anim-section">
            <h2 className="text-3xl font-black uppercase text-secondary mb-8 text-center">What We Believe</h2>
            <div className="space-y-4">
                {[
                    { title: "The Scriptures", content: "We believe the Bible to be the inspired, the only infallible, authoritative Word of God." },
                    { title: "The Trinity", content: "We believe that there is one God, eternally existent in three persons: Father, Son and Holy Spirit." },
                    { title: "Salvation", content: "We believe that for the salvation of lost and sinful people, regeneration by the Holy Spirit is absolutely essential." },
                    { title: "The Church", content: "We believe in the spiritual unity of believers in our Lord Jesus Christ." }
                ].map((belief, idx) => (
                    <details key={idx} className="group bg-white rounded-lg shadow-sm border border-gray-100 open:shadow-md transition-shadow">
                        <summary className="flex cursor-pointer items-center justify-between p-6 font-bold text-lg text-primary select-none">
                            <span>{belief.title}</span>
                            <span className="text-accent transition-transform group-open:rotate-180">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </span>
                        </summary>
                        <div className="px-6 pb-6 pt-0 text-gray-500 font-light leading-relaxed animate-in slide-in-from-top-2 duration-200">
                            {belief.content}
                        </div>
                    </details>
                ))}
            </div>
        </section>

      </div>
    </div>
  );
};

export default About;
