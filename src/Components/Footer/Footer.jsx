import { useState } from "react";
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin, ArrowRight, Heart } from "lucide-react";
import { Link } from "react-router";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const socialLinks = [
    { icon: Facebook, href: "#", color: "hover:text-blue-400" },
    { icon: Instagram, href: "#", color: "hover:text-pink-400" },
    { icon: Twitter, href: "#", color: "hover:text-blue-300" },
    { icon: Linkedin, href: "#", color: "hover:text-blue-500" },
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Products", path: "/products" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const supportLinks = [
    { name: "Help Center", path: "/help" },
    { name: "Shipping Info", path: "/shipping" },
    { name: "Returns", path: "/returns" },
    { name: "Size Guide", path: "/size-guide" },
    { name: "FAQs", path: "/faqs" },
  ];

  return (
    <footer className="bg-yellow-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_white_1px,_transparent_0)] bg-[length:40px_40px]" />
      </div>
      
      <div className="relative z-10">
        <div className="lg:container mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-600 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Comfort
              </h2>
            </div>
            
            <p className="text-gray-300 leading-relaxed text-sm">
              We provide high-quality furniture and home interior products that transform your space into a comfortable, stylish sanctuary you'll love coming home to.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`p-2 bg-white/10 rounded-lg backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:scale-110 ${social.color}`}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3">
              {quickLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2 flex items-center gap-2 group"
                >
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-lg mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Support
            </h4>
            <div className="flex flex-col gap-3">
              {supportLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="text-gray-300 hover:text-white transition-all duration-300 hover:translate-x-2 flex items-center gap-2 group"
                >
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-lg bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Contact Info
              </h4>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-300">
                  <Phone size={16} className="text-yellow-600" />
                  <span>(+251) 904-08273</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-300">
                  <Mail size={16} className="text-yellow-600" />
                  <span>info@comfort.com</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-300">
                  <MapPin size={16} className="text-yellow-600" />
                  <span>Addis Ababa, Ethiopia</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-lg bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Newsletter
              </h4>
              <p className="text-gray-300 text-sm">
                Subscribe to get updates on new products and special offers.
              </p>
              
              {isSubscribed ? (
                <div className="bg-green-500/20 border border-yellow-500/50 text-green-300 px-4 py-3 rounded-xl text-center backdrop-blur-sm">
                   Thank you for subscribing!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 focus:border-purple-400 focus:outline-none transition-all duration-300 placeholder-gray-400"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-yellow-700 hover:bg-yellow-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    Subscribe
                    <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-8">
          <div className="lg:container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-gray-400 text-sm flex items-center gap-1">
                © {new Date().getFullYear()} Comfort. All rights reserved.
              </div>
              
              <div className="flex items-center gap-6 text-sm text-gray-400">
                <Link to="/privacy" className="hover:text-white transition-colors duration-300">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="hover:text-white transition-colors duration-300">
                  Terms of Service
                </Link>
                <Link to="/cookies" className="hover:text-white transition-colors duration-300">
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;