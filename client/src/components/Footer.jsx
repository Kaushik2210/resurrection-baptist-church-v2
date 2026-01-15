import { Phone, MapPin, Clock, Mail, Facebook, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full">
      {/* Blue Top Section */}
      <div className="bg-primary py-12 text-white border-b-8 border-white">
        <div className="container-boxed grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
            <div className="px-4">
                <Clock className="w-8 h-8 mx-auto mb-4 text-white/80" />
                <h4 className="text-xl font-bold uppercase mb-2 text-white">Sunday Service</h4>
                <p className="text-white/90">9:00 AM & 11:00 AM<br/><span className="text-sm opacity-75">Main Sanctuary</span></p>
            </div>
            <div className="px-4 pt-8 md:pt-0">
                <MapPin className="w-8 h-8 mx-auto mb-4 text-white/80" />
                <h4 className="text-xl font-bold uppercase mb-2 text-white">Our Location</h4>
                <p className="text-white/90">123 Church Avenue<br/>Nashville, TN 37203</p>
            </div>
            <div className="px-4 pt-8 md:pt-0">
                <Phone className="w-8 h-8 mx-auto mb-4 text-white/80" />
                <h4 className="text-xl font-bold uppercase mb-2 text-white">Contact Us</h4>
                <p className="text-white/90">+1 (555) 123-4567<br/>hello@resurrection.church</p>
            </div>
        </div>
      </div>

      {/* Dark Bottom Section */}
      <div className="bg-secondary text-gray-400 py-16">
        <div className="container-boxed grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
                <h3 className="text-2xl font-bold text-white uppercase mb-6">About Us</h3>
                <p className="leading-relaxed mb-6 text-sm">
                    We are a community dedicated to faith, hope, and love. Join us as we resurrect lives through the word of God. Our mission is to reach the lost and equip the found.
                </p>
                <div className="flex space-x-4">
                    <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-all"><Facebook size={18} /></a>
                    <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-all"><Instagram size={18} /></a>
                    <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-all"><Youtube size={18} /></a>
                </div>
            </div>
            
            <div>
                <h3 className="text-lg font-bold text-white uppercase mb-6">Quick Links</h3>
                <ul className="space-y-3 text-sm font-medium">
                    {['About Us', 'Ministries', 'Sermons', 'Events', 'Contact'].map((item) => (
                        <li key={item}>
                            <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-accent transition-colors block py-1 border-b border-white/5 hover:pl-2 transition-all">
                                {item}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <h3 className="text-lg font-bold text-white uppercase mb-6">Weekly Email</h3>
                <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                    <input 
                        type="email" 
                        placeholder="Email Address" 
                        className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-accent transition-colors"
                    />
                    <button className="w-full bg-accent hover:bg-white hover:text-accent text-white font-bold py-3 rounded uppercase text-xs tracking-widest transition-colors">
                        Sign Up
                    </button>
                </form>
            </div>
        </div>
        
        <div className="container-boxed mt-16 pt-8 border-t border-white/5 text-center text-xs uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} Resurrection Baptist Church. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
