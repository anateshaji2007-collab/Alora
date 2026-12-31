import { useEffect, useState, type FormEvent } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/shop?filter=new', label: 'New Arrivals' },
  { to: '/track-order', label: 'Track Order' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { cartCount, wishlist, setCartDrawerOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (q) {
      navigate(`/shop?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#222222]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand wordmark (single text element) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 -ml-2 flex items-center justify-center text-[#222222] hover:text-[#5B2A45] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <Link
            to="/"
            className="font-serif text-2xl font-semibold tracking-tight text-[#5B2A45] whitespace-nowrap shrink-0"
          >
            Alora
          </Link>
        </div>

        {/* Zone 2: Clean single-line text nav links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-sm whitespace-nowrap shrink-0 transition-colors border-b py-1 ${
                  isActive && link.to !== '/shop?filter=new'
                    ? 'text-[#5B2A45] border-[#B8975A] font-medium'
                    : 'text-[#222222]/80 border-transparent hover:text-[#5B2A45] hover:border-[#B8975A]/60'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Search, Wishlist, and Bag action */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => !v);
              setMobileMenuOpen(false);
            }}
            aria-label="Search dresses"
            aria-expanded={searchOpen}
            className="w-10 h-10 flex items-center justify-center text-[#222222] hover:text-[#5B2A45] transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px] stroke-[1.7]" aria-hidden="true" />
          </button>

          <Link
            to="/shop?wishlist=true"
            aria-label={`Wishlist (${wishlist.length} saved)`}
            className="relative w-10 h-10 flex items-center justify-center text-[#222222] hover:text-[#5B2A45] transition-colors"
          >
            <Heart className="w-[18px] h-[18px] stroke-[1.7]" aria-hidden="true" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1 text-[10px] font-semibold tabular-nums text-[#5B2A45]">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="flex items-center gap-2 h-10 px-3 sm:px-4 bg-[#5B2A45] text-[#FAF7F2] hover:bg-[#451F34] text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.7]" aria-hidden="true" />
            <span>Bag</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Expandable Search Row */}
      {searchOpen && (
        <div className="border-t border-[#222222]/10 bg-[#FAF7F2]">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3"
          >
            <Search className="w-4 h-4 text-[#222222]/50 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search linen midi, plum satin, Anarkali, bridal..."
              autoFocus
              aria-label="Search dress collection"
              className="flex-1 bg-transparent text-sm text-[#222222] placeholder:text-[#222222]/45 border-b border-[#222222]/25 py-2 focus:border-[#5B2A45] focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-[#5B2A45] text-[#FAF7F2] text-xs font-medium hover:bg-[#451F34] transition-colors whitespace-nowrap cursor-pointer"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search bar"
              className="p-2 text-[#222222]/60 hover:text-[#222222] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#222222]/10 bg-[#FAF7F2] px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 text-base font-serif text-[#222222] border-b border-[#222222]/8 hover:text-[#5B2A45] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 flex items-center gap-6 text-xs text-[#222222]/70">
            <Link to="/faq" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#5B2A45]">
              FAQ
            </Link>
            <Link to="/returns" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#5B2A45]">
              Returns & Exchange
            </Link>
            <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#5B2A45]">
              Full Bag
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
