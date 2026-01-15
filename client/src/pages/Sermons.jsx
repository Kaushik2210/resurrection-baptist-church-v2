import { useState, useEffect, useRef } from 'react';
import api from '../utils/api';
import { Play, Search, Filter, X } from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const Sermons = () => {
  const [sermons, setSermons] = useState([]);
  const [filteredSermons, setFilteredSermons] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);
  const containerRef = useRef(null);

  // Expanded Mock Data
  const mockSermons = [
    { _id: '1', title: 'Faith Over Fear', preacher: 'Rev. Johnson', topic: 'Faith', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Trusting God in difficult times and overcoming anxiety with scripture.', date: new Date('2024-01-15') },
    { _id: '2', title: 'The Power of Prayer', preacher: 'Pst. David', topic: 'Prayer', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'How prayer changes things and aligns us with God\'s will.', date: new Date('2024-01-08') },
    { _id: '3', title: 'Walking in Love', preacher: 'Rev. Johnson', topic: 'Love', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Loving your neighbor as yourself is the greatest commandment.', date: new Date('2024-01-01') },
    { _id: '4', title: 'Divine Favor', preacher: 'Pst. Mary', topic: 'Grace', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Understanding God\'s favor and how to position yourself for it.', date: new Date('2023-12-25') },
    { _id: '5', title: 'Kingdom Stewardship', preacher: 'Rev. Johnson', topic: 'Service', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Serving God with your time, talent, and treasure.', date: new Date('2023-12-18') },
    { _id: '6', title: 'The Holy Spirit', preacher: 'Pst. David', topic: 'Holy Spirit', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Living a spirit-led life in a modern world.', date: new Date('2023-12-11') },
  ];

  const topics = ['All', 'Faith', 'Prayer', 'Love', 'Grace', 'Service', 'Holy Spirit'];

  useEffect(() => {
    const fetchSermons = async () => {
      try {
        const res = await api.get('/sermons');
        if (res.data.length > 0) {
            setSermons(res.data);
            setFilteredSermons(res.data);
        } else {
            setSermons(mockSermons);
            setFilteredSermons(mockSermons);
        }
      } catch (err) {
        console.error("Failed to fetch sermons", err);
        setSermons(mockSermons);
        setFilteredSermons(mockSermons);
      }
    };
    fetchSermons();
  }, []);

  useEffect(() => {
    let results = sermons;

    if (search) {
        results = results.filter(sermon =>
            sermon.title.toLowerCase().includes(search.toLowerCase()) ||
            sermon.preacher.toLowerCase().includes(search.toLowerCase())
        );
    }

    if (selectedTopic !== 'All') {
        results = results.filter(sermon => sermon.topic === selectedTopic);
    }

    setFilteredSermons(results);
  }, [search, selectedTopic, sermons]);

  useGSAP(() => {
    gsap.from('.sermon-card', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.05,
      ease: 'power2.out',
      clearProps: 'all' // Ensure hover effects work after animation
    });
  }, { scope: containerRef, dependencies: [filteredSermons] });

  return (
    <div className="pt-32 pb-24 min-h-screen bg-neutral-light" ref={containerRef}>
      <div className="container-boxed">
        
        {/* Header */}
        <div className="text-center mb-12">
            <h1 className="text-3xl md:text-6xl font-black uppercase text-secondary mb-6">Sermon Library</h1>
            <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
                Explore our collection of life-changing messages. Filter by topic or search for your favorite preacher.
            </p>
        </div>
        
        {/* Search and Filter Section */}
        <div className="max-w-4xl mx-auto mb-16 flex flex-col md:flex-row gap-6 items-center">
            {/* Search Bar */}
            <div className="relative flex-1 w-full">
                <input 
                    type="text" 
                    placeholder="Search by title or preacher..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 bg-white shadow-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all placeholder:text-gray-400"
                />
                <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                {search && (
                    <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-accent">
                        <X className="w-5 h-5" />
                    </button>
                )}
            </div>

            {/* Topic Filters (Horizontal Scroll on Mobile) */}
            <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto md:pb-0 scrollbar-hide">
                {topics.map(topic => (
                    <button
                        key={topic}
                        onClick={() => setSelectedTopic(topic)}
                        className={`px-6 py-3 rounded-full text-sm font-bold tracking-wide transition-all whitespace-nowrap ${
                            selectedTopic === topic 
                            ? 'bg-accent text-white shadow-md shadow-accent/30' 
                            : 'bg-white text-gray-500 hover:bg-gray-100 border border-transparent hover:border-gray-200'
                        }`}
                    >
                        {topic}
                    </button>
                ))}
            </div>
        </div>

        {/* Main Player */}
        {activeVideo && (
          <div className="mb-20 bg-black rounded-xl overflow-hidden shadow-2xl aspect-video border-4 border-white/20 ring-1 ring-black/50 mx-auto max-w-5xl animate-in fade-in zoom-in duration-300">
            <iframe 
              src={activeVideo} 
              title="Sermon Player" 
              className="w-full h-full" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        )}

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSermons.length > 0 ? (
            filteredSermons.map((sermon) => (
                <div 
                key={sermon._id} 
                className="sermon-card group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2"
                onClick={() => setActiveVideo(sermon.videoUrl)}
                >
                <div className="h-60 bg-gray-900 relative flex items-center justify-center overflow-hidden">
                    <img 
                        src={`https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80`} 
                        alt={sermon.title} 
                        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80"></div>
                    
                    <div className="z-10 w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:bg-accent group-hover:border-accent group-hover:scale-110 transition-all duration-300">
                        <Play className="w-6 h-6 text-white fill-white ml-1" />
                    </div>

                    <div className="absolute top-4 right-4">
                        <span className="bg-black/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/10">
                            {sermon.topic || 'Sermon'}
                        </span>
                    </div>
                </div>
                
                <div className="p-8">
                    <div className="flex items-center text-xs text-accent font-bold uppercase tracking-widest mb-3 space-x-2">
                        <span>{new Date(sermon.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-gray-400">{sermon.preacher}</span>
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors leading-tight line-clamp-2">
                        {sermon.title}
                    </h3>
                    <p className="text-gray-500 line-clamp-2 leading-relaxed font-light text-sm">
                        {sermon.description}
                    </p>
                </div>
                </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
                <p className="text-gray-400 text-lg">No sermons found matching your criteria.</p>
                <button 
                    onClick={() => {setSearch(''); setSelectedTopic('All');}}
                    className="mt-4 text-accent font-bold hover:underline"
                >
                    Clear Filters
                </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sermons;
