import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { Calendar, User, ArrowLeft, Loader } from 'lucide-react';

const NewsPost = () => {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await api.get(`/posts/${id}`);
                setPost(res.data);
            } catch (err) {
                console.error("Failed to fetch post", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [id]);

    if (loading) {
        return (
            <div className="pt-32 min-h-screen bg-neutral-light flex justify-center items-start">
                <Loader className="w-10 h-10 text-accent animate-spin" />
            </div>
        );
    }

    if (!post) {
        return (
            <div className="pt-32 min-h-screen bg-neutral-light flex flex-col justify-center items-center">
                <h2 className="text-2xl font-bold text-gray-400 mb-4">Post not found</h2>
                <Link to="/news" className="text-accent hover:underline font-bold">Back to News</Link>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-24 min-h-screen bg-neutral-light">
            <article className="max-w-4xl mx-auto bg-white shadow-2xl overflow-hidden border-t-8 border-primary animate-in fade-in duration-500">
                {/* Hero Image */}
                <div className="h-[300px] md:h-[400px] w-full overflow-hidden relative">
                    <img 
                        src={post.image || 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800'} 
                        alt={post.title} 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6 md:p-12 text-white">
                        <Link to="/news" className="inline-flex items-center text-white/80 hover:text-white mb-4 md:mb-6 transition-colors text-xs md:text-sm font-bold uppercase tracking-widest">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back to News
                        </Link>
                        <h1 className="text-2xl md:text-5xl font-black uppercase mb-4 leading-tight">{post.title}</h1>
                        <div className="flex items-center space-x-6 text-xs md:text-sm font-bold uppercase tracking-wider text-white/80">
                            <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-2 text-accent" />
                                {new Date(post.date).toLocaleDateString()}
                            </div>
                            <div className="flex items-center">
                                <User className="w-4 h-4 mr-2 text-accent" />
                                {post.author}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-8 md:p-12">
                    <div className="prose prose-lg max-w-none text-gray-600 font-light leading-loose">
                        {post.content.split('\n').map((paragraph, idx) => (
                            <p key={idx} className="mb-6">{paragraph}</p>
                        ))}
                    </div>

                    {/* Tags */}
                    {post.tags && post.tags.length > 0 && (
                        <div className="mt-12 pt-8 border-t border-gray-100">
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Tags</h4>
                            <div className="flex flex-wrap gap-2">
                                {post.tags.map(tag => (
                                    <span key={tag} className="bg-neutral-light text-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </article>
        </div>
    );
};

export default NewsPost;
