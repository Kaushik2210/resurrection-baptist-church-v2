import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Calendar, User, Search, X, Loader } from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const News = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const containerRef = useRef(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await api.get('/posts');
                setPosts(res.data);
            } catch (err) {
                console.error("Failed to fetch posts", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    useGSAP(() => {
        if (!loading && posts.length > 0) {
            gsap.from('.news-card', {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out'
            });
        }
    }, { scope: containerRef, dependencies: [loading, posts] });

    if (loading) {
        return (
            <div className="pt-32 min-h-screen bg-neutral-light flex justify-center items-start">
                <Loader className="w-10 h-10 text-accent animate-spin" />
            </div>
        );
    }

    return (
        <div ref={containerRef} className="pt-32 pb-24 min-h-screen bg-neutral-light">
            <div className="container-boxed">
                <div className="text-center mb-16">
                    <h1 className="text-3xl md:text-6xl font-black uppercase text-secondary mb-6">News & Updates</h1>
                    <div className="w-24 h-1 bg-accent mx-auto mb-8"></div>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
                        Stay connected with the latest announcements, events, and stories from our church family.
                    </p>
                </div>

                {posts.length === 0 ? (
                    <div className="text-center py-20 bg-white shadow-sm border border-gray-100 rounded-lg">
                        <p className="text-gray-400 text-lg">No updates available at the moment.</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map(post => (
                            <Link to={`/news/${post._id}`} key={post._id} className="news-card group bg-white shadow-xl hover:shadow-2xl transition-all duration-300 border-t-4 border-transparent hover:border-accent overflow-hidden flex flex-col h-full">
                                <div className="h-48 overflow-hidden relative">
                                    <img 
                                        src={post.image || 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800'} 
                                        alt={post.title} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-secondary/20 group-hover:bg-secondary/0 transition-colors"></div>
                                </div>
                                <div className="p-8 flex-1 flex flex-col">
                                    <div className="flex items-center text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 space-x-4">
                                        <div className="flex items-center">
                                            <Calendar className="w-3 h-3 mr-1 text-accent" />
                                            {new Date(post.date).toLocaleDateString()}
                                        </div>
                                    </div>
                                    
                                    <h3 className="text-xl font-bold text-secondary uppercase mb-3 group-hover:text-accent transition-colors line-clamp-2">
                                        {post.title}
                                    </h3>
                                    
                                    <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3 font-light flex-1">
                                        {post.content.replace(/<[^>]+>/g, '')}
                                    </p>

                                    <span className="text-accent font-bold text-xs uppercase tracking-widest group-hover:translate-x-1 transition-transform inline-flex items-center">
                                        Read Article &rarr;
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default News;
