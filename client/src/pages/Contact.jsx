import { useState } from 'react';
import api from '../utils/api';
import { Send, CheckCircle, AlertCircle, Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        whatsapp: '',
        message: ''
    });
    const [status, setStatus] = useState(null); // 'loading', 'success', 'error'

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            await api.post('/enquiries', formData);
            setStatus('success');
            setFormData({ name: '', email: '', whatsapp: '', message: '' });
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    return (
        <div className="pt-32 pb-24 min-h-screen bg-neutral-light">
            <div className="container-boxed grid md:grid-cols-2 gap-16 items-start">
                
                {/* Contact Info */}
                <div className="flex flex-col justify-center animate-in slide-in-from-left duration-700">
                    <h1 className="text-3xl md:text-5xl font-black text-secondary mb-6 uppercase">Get in Touch</h1>
                    <div className="w-20 h-1 bg-accent mb-8"></div>
                    <p className="text-lg text-gray-500 mb-10 leading-relaxed font-light">
                        We'd love to hear from you. Whether you have a prayer request, a question about our ministries, or just want to say hello, we are here for you.
                    </p>
                    <div className="space-y-6">
                        <div className="flex items-start space-x-4 p-6 bg-white shadow-sm border-l-4 border-accent hover:shadow-md transition-shadow">
                            <div className="p-3 bg-neutral-light rounded-full text-primary">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-secondary text-lg uppercase">Church Office</h3>
                                <p className="text-gray-500 text-sm">office@resurrectionbaptist.com</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4 p-6 bg-white shadow-sm border-l-4 border-accent hover:shadow-md transition-shadow">
                            <div className="p-3 bg-neutral-light rounded-full text-primary">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-secondary text-lg uppercase">Call / WhatsApp</h3>
                                <p className="text-gray-500 text-sm">+1 234 567 8900</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4 p-6 bg-white shadow-sm border-l-4 border-accent hover:shadow-md transition-shadow">
                            <div className="p-3 bg-neutral-light rounded-full text-primary">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-secondary text-lg uppercase">Visit Us</h3>
                                <p className="text-gray-500 text-sm">123 Church Avenue, Nashville, TN</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white p-10 shadow-2xl border-t-8 border-primary relative overflow-hidden animate-in slide-in-from-right duration-700 delay-200">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -mr-8 -mt-8"></div>
                    <h2 className="text-2xl font-black mb-8 text-secondary uppercase relative z-10">Send us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Name</label>
                            <input 
                                type="text" 
                                name="name" 
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:ring-0 focus:border-accent outline-none transition-colors bg-cream/50"
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Email</label>
                            <input 
                                type="email" 
                                name="email" 
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:ring-0 focus:border-accent outline-none transition-colors bg-cream/50"
                                placeholder="john@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">WhatsApp Number</label>
                            <input 
                                type="tel" 
                                name="whatsapp" 
                                required
                                value={formData.whatsapp}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:ring-0 focus:border-accent outline-none transition-colors bg-cream/50"
                                placeholder="+1234567890"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Message</label>
                            <textarea 
                                name="message" 
                                required
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:ring-0 focus:border-accent outline-none transition-colors bg-cream/50"
                                placeholder="How can we help you?"
                            ></textarea>
                        </div>

                        <button 
                            type="submit" 
                            disabled={status === 'loading'}
                            className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-4 rounded-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {status === 'loading' ? (
                                <span>Sending...</span>
                            ) : (
                                <>
                                    <span>Send Message</span>
                                    <Send className="w-4 h-4" />
                                </>
                            )}
                        </button>

                        {status === 'success' && (
                            <div className="flex items-center text-green-700 bg-green-50 p-4 rounded-lg border border-green-200 animate-in fade-in">
                                <CheckCircle className="w-5 h-5 mr-3" />
                                <span>Message sent successfully! We'll get back to you soon.</span>
                            </div>
                        )}
                        {status === 'error' && (
                            <div className="flex items-center text-red-700 bg-red-50 p-4 rounded-lg border border-red-200 animate-in fade-in">
                                <AlertCircle className="w-5 h-5 mr-3" />
                                <span>Something went wrong. Please try again.</span>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
