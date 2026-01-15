import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Lock, LogOut, Video, MessageSquare, Plus, Check, Newspaper, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [activeTab, setActiveTab] = useState('sermons');
    
    // Login State
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');

    // Dashboard Data
    const [sermons, setSermons] = useState([]);
    const [enquiries, setEnquiries] = useState([]);
    const [posts, setPosts] = useState([]);
    
    // New Sermon Form
    const [newSermon, setNewSermon] = useState({ title: '', preacher: '', videoUrl: '', topic: 'Other', description: '', date: '' });
    // New Post Form
    const [newPost, setNewPost] = useState({ title: '', content: '', image: '', tags: '', author: 'Admin' });

    const [submitStatus, setSubmitStatus] = useState('');

    useEffect(() => {
        if (token) {
            fetchData();
        }
    }, [token, activeTab]);

    const fetchData = async () => {
        const config = { headers: { 'x-auth-token': token } };
        try {
            if (activeTab === 'sermons') {
                const res = await api.get('/sermons');
                setSermons(res.data);
            } else if (activeTab === 'enquiries') {
                const res = await api.get('/enquiries', config);
                setEnquiries(res.data);
            } else if (activeTab === 'news') {
                const res = await api.get('/posts');
                setPosts(res.data);
            }
        } catch (err) {
            console.error(err);
            if (err.response && err.response.status === 401) {
                logout();
            }
        }
    };

    const login = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', { username, password });
            setToken(res.data.token);
            localStorage.setItem('token', res.data.token);
            setLoginError('');
        } catch (err) {
            setLoginError('Invalid Credentials');
        }
    };

    const logout = () => {
        setToken(null);
        localStorage.removeItem('token');
    };

    const handleSermonSubmit = async (e) => {
        e.preventDefault();
        const config = { headers: { 'x-auth-token': token } };
        try {
            await api.post('/sermons', newSermon, config);
            setSubmitStatus('success');
            setNewSermon({ title: '', preacher: '', videoUrl: '', topic: 'Other', description: '', date: '' });
            fetchData();
            setTimeout(() => setSubmitStatus(''), 3000);
        } catch (err) {
            console.error(err);
            setSubmitStatus('error');
        }
    };

    const handlePostSubmit = async (e) => {
        e.preventDefault();
        const config = { headers: { 'x-auth-token': token } };
        try {
            // Process tags
            const postData = {
                ...newPost,
                tags: newPost.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
            };
            
            await api.post('/posts', postData, config);
            setSubmitStatus('success');
            setNewPost({ title: '', content: '', image: '', tags: '', author: 'Admin' });
            fetchData();
            setTimeout(() => setSubmitStatus(''), 3000);
        } catch (err) {
            console.error(err);
            setSubmitStatus('error');
        }
    };

    const handleDeletePost = async (id) => {
        if(!window.confirm('Are you sure you want to delete this post?')) return;
        const config = { headers: { 'x-auth-token': token } };
        try {
            await api.delete(`/posts/${id}`, config);
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    if (!token) {
        return (
            <div className="min-h-screen bg-neutral-light flex items-center justify-center pt-20 pb-12">
                <div className="bg-white p-10 shadow-2xl w-full max-w-md border-t-4 border-accent">
                    <div className="text-center mb-8">
                        <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Lock className="w-10 h-10 text-primary" />
                        </div>
                        <h2 className="text-3xl font-black uppercase text-secondary">Pastor's Dashboard</h2>
                        <p className="text-gray-500 mt-2 font-bold text-sm tracking-wide">Please sign in to continue</p>
                    </div>
                    {loginError && <p className="text-red-500 text-center mb-4 bg-red-50 p-2 rounded border border-red-100">{loginError}</p>}
                    <form onSubmit={login} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 focus:ring-0 focus:border-accent outline-none bg-gray-50 text-lg rounded-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 focus:ring-0 focus:border-accent outline-none bg-gray-50 text-lg rounded-none"
                            />
                        </div>
                        <button type="submit" className="w-full bg-primary text-white py-4 font-bold text-lg uppercase tracking-widest hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                            Sign In
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-light pt-32 pb-20">
            <div className="container-boxed">
                <div className="flex justify-between items-center mb-12">
                    <h1 className="text-4xl font-black uppercase text-secondary">Dashboard</h1>
                    <button onClick={logout} className="flex items-center space-x-2 text-gray-500 hover:text-red-600 transition-colors font-bold uppercase text-sm tracking-wider">
                        <LogOut className="w-5 h-5" />
                        <span>Sign Out</span>
                    </button>
                </div>

                <div className="bg-white shadow-xl min-h-[600px] flex flex-col md:flex-row border-t-8 border-primary">
                    {/* Sidebar */}
                    <div className="w-full md:w-64 bg-secondary text-white p-4 md:p-6 flex-shrink-0">
                        <div className="flex md:flex-col space-x-4 md:space-x-0 md:space-y-4 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
                            <button 
                                onClick={() => setActiveTab('sermons')}
                                className={`flex-shrink-0 flex items-center space-x-3 px-4 md:px-6 py-3 md:py-4 transition-all uppercase text-xs md:text-sm font-bold tracking-wider rounded md:rounded-none whitespace-nowrap ${activeTab === 'sermons' ? 'bg-accent text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}
                            >
                                <Video className="w-5 h-5" />
                                <span className="tracking-wide">Sermons</span>
                            </button>
                            <button 
                                onClick={() => setActiveTab('news')}
                                className={`flex-shrink-0 flex items-center space-x-3 px-4 md:px-6 py-3 md:py-4 transition-all uppercase text-xs md:text-sm font-bold tracking-wider rounded md:rounded-none whitespace-nowrap ${activeTab === 'news' ? 'bg-accent text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}
                            >
                                <Newspaper className="w-5 h-5" />
                                <span className="tracking-wide">News</span>
                            </button>
                            <button 
                                onClick={() => setActiveTab('enquiries')}
                                className={`flex-shrink-0 flex items-center space-x-3 px-4 md:px-6 py-3 md:py-4 rounded md:rounded-lg transition-all uppercase text-xs md:text-sm font-bold tracking-wider whitespace-nowrap ${activeTab === 'enquiries' ? 'bg-accent text-white shadow-lg' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                            >
                                <MessageSquare className="w-5 h-5" />
                                <span className="font-bold tracking-wide">Enquiries</span>
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6 md:p-10 overflow-y-auto bg-white">
                        {activeTab === 'sermons' && (
                            <div>
                                <h2 className="text-2xl font-serif font-bold mb-8 flex items-center text-primary border-b border-gray-100 pb-4">
                                    <Plus className="w-6 h-6 mr-3 text-accent" /> Add New Sermon
                                </h2>
                                <form onSubmit={handleSermonSubmit} className="bg-gray-50 p-8 rounded-xl mb-12 border border-gray-100 shadow-inner">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Title</label>
                                            <input type="text" value={newSermon.title} onChange={e => setNewSermon({...newSermon, title: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-0 outline-none" required />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Preacher</label>
                                            <input type="text" value={newSermon.preacher} onChange={e => setNewSermon({...newSermon, preacher: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-0 outline-none" required />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Topic</label>
                                            <select 
                                                value={newSermon.topic} 
                                                onChange={e => setNewSermon({...newSermon, topic: e.target.value})} 
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-0 outline-none bg-white"
                                            >
                                                {['Faith', 'Prayer', 'Love', 'Grace', 'Service', 'Holy Spirit', 'Other'].map(t => (
                                                    <option key={t} value={t}>{t}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Date</label>
                                            <input type="date" value={newSermon.date} onChange={e => setNewSermon({...newSermon, date: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-0 outline-none" />
                                        </div>
                                        <div className="col-span-2">
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Google Drive Link / Video URL</label>
                                            <input type="text" value={newSermon.videoUrl} onChange={e => setNewSermon({...newSermon, videoUrl: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-0 outline-none" required />
                                            <p className="text-xs text-gray-400 mt-2">Paste standard Google Drive link. System will convert automatically.</p>
                                        </div>
                                        <div className="col-span-2">
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Description</label>
                                            <textarea value={newSermon.description} onChange={e => setNewSermon({...newSermon, description: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-0 outline-none" rows="3"></textarea>
                                        </div>
                                    </div>
                                    <button type="submit" className="mt-8 bg-black text-white px-8 py-3 rounded-lg font-bold hover:bg-accent transition-colors shadow-lg">
                                        Upload Sermon
                                    </button>
                                    {submitStatus === 'success' && <span className="ml-4 text-green-600 font-bold flex items-center inline-block mt-2 animate-in fade-in"><Check className="w-5 h-5 mr-1"/> Saved Successfully!</span>}
                                </form>

                                <h3 className="text-xl font-bold mb-6 text-primary border-b border-gray-100 pb-2">Recent Sermons</h3>
                                <div className="space-y-4">
                                    {sermons.map(s => (
                                        <div key={s._id} className="flex justify-between items-center bg-gray-50 p-6 rounded-xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-100">
                                            <div>
                                                <h4 className="font-bold text-lg text-primary">{s.title}</h4>
                                                <div className="flex items-center space-x-2 mt-1">
                                                    <span className="text-sm text-accent font-medium">{s.preacher}</span>
                                                    <span className="text-gray-300">•</span>
                                                    <span className="text-xs text-gray-400 uppercase tracking-wider">{s.topic}</span>
                                                </div>
                                            </div>
                                            <span className="text-sm font-mono text-gray-400">{new Date(s.date).toLocaleDateString()}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'news' && (
                            <div>
                                <h2 className="text-2xl font-black uppercase mb-8 text-secondary border-b border-gray-100 pb-4 flex items-center">
                                    <Plus className="w-6 h-6 mr-3 text-accent" /> Publish News
                                </h2>
                                <form onSubmit={handlePostSubmit} className="bg-gray-50 p-8 rounded-xl mb-12 border border-gray-100 shadow-inner">
                                    <div className="grid grid-cols-1 gap-8">
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Title</label>
                                            <input type="text" value={newPost.title} onChange={e => setNewPost({...newPost, title: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-0 outline-none" required />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Image URL</label>
                                            <input type="text" value={newPost.image} onChange={e => setNewPost({...newPost, image: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-0 outline-none" placeholder="https://..." />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Tags (Comma Separated)</label>
                                            <input type="text" value={newPost.tags} onChange={e => setNewPost({...newPost, tags: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-0 outline-none" placeholder="Announcement, Event, Story" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Content</label>
                                            <textarea value={newPost.content} onChange={e => setNewPost({...newPost, content: e.target.value})} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-accent focus:ring-0 outline-none" rows="6" required></textarea>
                                        </div>
                                    </div>
                                    <button type="submit" className="mt-8 bg-black text-white px-8 py-3 rounded-lg font-bold hover:bg-accent transition-colors shadow-lg uppercase tracking-widest">
                                        Publish Article
                                    </button>
                                    {submitStatus === 'success' && <span className="ml-4 text-green-600 font-bold flex items-center inline-block mt-2 animate-in fade-in"><Check className="w-5 h-5 mr-1"/> Published Successfully!</span>}
                                </form>

                                <h3 className="text-xl font-bold mb-6 text-primary border-b border-gray-100 pb-2">Recent Articles</h3>
                                <div className="space-y-4">
                                    {posts.map(p => (
                                        <div key={p._id} className="flex justify-between items-center bg-gray-50 p-6 rounded-xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-100">
                                            <div>
                                                <h4 className="font-bold text-lg text-secondary">{p.title}</h4>
                                                <div className="flex items-center space-x-2 mt-1">
                                                    <span className="text-sm text-accent font-medium">{new Date(p.date).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                            <button onClick={() => handleDeletePost(p._id)} className="text-red-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors">
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}


                        {activeTab === 'enquiries' && (
                            <div>
                                <h2 className="text-2xl font-black uppercase mb-8 text-secondary border-b border-gray-100 pb-4">Enquiries</h2>
                                <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                                    <table className="min-w-full bg-white">
                                        <thead>
                                            <tr className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider leading-normal font-bold">
                                                <th className="py-4 px-6 text-left">Date</th>
                                                <th className="py-4 px-6 text-left">Name</th>
                                                <th className="py-4 px-6 text-left">Contact</th>
                                                <th className="py-4 px-6 text-left">Message</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-gray-600 text-sm font-light">
                                            {enquiries.map(e => (
                                                <tr key={e._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                                    <td className="py-4 px-6 text-left whitespace-nowrap font-mono">
                                                        {new Date(e.date).toLocaleDateString()}
                                                    </td>
                                                    <td className="py-4 px-6 text-left font-bold text-primary">
                                                        {e.name}
                                                    </td>
                                                    <td className="py-4 px-6 text-left">
                                                        <div className="font-medium text-gray-900">{e.email}</div>
                                                        <div className="text-xs text-accent mt-1">{e.whatsapp}</div>
                                                    </td>
                                                    <td className="py-4 px-6 text-left leading-relaxed">
                                                        {e.message}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
