import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    setEmail('');
    showToast('Thank you for joining the Alora lookbook list (demo)');
  };

  return (
    <footer className="bg-[#E8ECE6] border-t border-[#1B2420]/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="font-serif text-2xl font-semibold text-[#1E4A3E]">
              Alora
            </Link>
            <p className="text-sm leading-relaxed text-[#1B2420]/75 max-w-sm">
              Thoughtfully crafted dresses designed for calm elegance across everyday moments,
              evenings, and heirloom celebrations — delivered straight to your door.
            </p>
            <p className="text-xs text-[#1B2420]/55">
              Demo storefront · Cash on Delivery simulation only. No card details are ever collected.
            </p>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-base text-[#1B2420]">Collections</h3>
            <ul className="space-y-2 text-sm text-[#1B2420]/75">
              <li>
                <Link to="/shop" className="hover:text-[#1E4A3E] transition-colors">
                  All Dresses
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Casual" className="hover:text-[#1E4A3E] transition-colors">
                  Casual
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Party" className="hover:text-[#1E4A3E] transition-colors">
                  Party
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Ethnic" className="hover:text-[#1E4A3E] transition-colors">
                  Ethnic
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Office" className="hover:text-[#1E4A3E] transition-colors">
                  Office
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Bridal" className="hover:text-[#1E4A3E] transition-colors">
                  Bridal
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-base text-[#1B2420]">Customer Care</h3>
            <ul className="space-y-2 text-sm text-[#1B2420]/75">
              <li>
                <Link to="/track-order" className="hover:text-[#1E4A3E] transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#1E4A3E] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[#1E4A3E] transition-colors">
                  Returns & Exchange
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#1E4A3E] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#1E4A3E] transition-colors">
                  About Alora
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#1E4A3E] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Lookbook Notes */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-serif text-base text-[#1B2420]">Seasonal Notes</h3>
            <p className="text-sm text-[#1B2420]/70 leading-relaxed">
              Receive quiet updates when new handloom, silk, and bridal silhouettes arrive.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for newsletter"
                className="flex-1 bg-[#F5F7F4] border border-[#1B2420]/20 px-3.5 py-2.5 text-sm text-[#1B2420] placeholder:text-[#1B2420]/45 focus:border-[#1E4A3E] focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#1E4A3E] text-[#F5F7F4] text-sm font-medium hover:bg-[#15362D] transition-colors whitespace-nowrap cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1B2420]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#1B2420]/60">
          <p>© {new Date().getFullYear()} Alora Boutique. All rights reserved.</p>
          <p>Bengaluru · Mumbai · New Delhi · Doorstep delivery across India</p>
        </div>
      </div>
    </footer>
  );
}
