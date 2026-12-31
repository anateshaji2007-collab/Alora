import { ArrowRight, RefreshCw, ShieldCheck, Truck, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import DressImage from '../components/DressImage';
import ProductCard from '../components/ProductCard';
import { CATEGORY_IMAGES, HERO_IMAGE, PRODUCTS } from '../data/products';
import { CATEGORY_DETAILS } from '../data/storeContent';

export default function HomePage() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller && !newArrivals.some((n) => n.id === p.id)).slice(0, 4);

  return (
    <div className="page-enter">
      {/* 1. Hero Banner */}
      <section className="relative w-full min-h-[540px] lg:min-h-[660px] flex items-center overflow-hidden bg-[#EFE7D6]">
        <DressImage
          src={HERO_IMAGE}
          alt="Alora boutique evening dress in deep plum silk inside a sunlit ivory limestone courtyard"
          loading="eager"
          objectPosition="68% 30%"
          className="absolute inset-0 w-full h-full"
        />
        {/* Measured contrast scrim anchored on left so Playfair headline stays crisp over ivory arches */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/72 to-transparent lg:w-3/4"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#5B2A45] font-medium">
              Autumn &amp; Festive Collection
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.08] font-medium text-[#222222]">
              Quiet elegance, delivered to your door.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#222222]/80 max-w-md">
              Timeless casual linens, sculpted satin midis, handwoven ethnic silhouettes, and
              heirloom bridal gowns crafted for unhurried grace.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#5B2A45] text-[#FAF7F2] text-sm font-medium tracking-wide hover:bg-[#451F34] transition-colors whitespace-nowrap"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
              </Link>
              <Link
                to="/shop?category=Bridal"
                className="text-sm font-medium text-[#222222] border-b border-[#B8975A] pb-1 hover:text-[#5B2A45] hover:border-[#5B2A45] transition-colors whitespace-nowrap"
              >
                Explore Bridal Edit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#222222]/10">
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#B8975A] font-medium">
              Browse by Occasion
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#222222]">
              Curated Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-sm text-[#5B2A45] hover:text-[#451F34] inline-flex items-center gap-1.5 border-b border-transparent hover:border-[#5B2A45] pb-0.5 transition-colors whitespace-nowrap"
          >
            <span>View all 20 dresses</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {CATEGORY_DETAILS.map(({ category, subtitle, countLabel }) => (
            <Link
              key={category}
              to={`/shop?category=${encodeURIComponent(category)}`}
              className="group flex flex-col"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#F2ECE1]">
                <DressImage
                  src={CATEGORY_IMAGES[category]}
                  alt={`${category} dresses at Alora`}
                  className="w-full h-full group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-3.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl text-[#222222] group-hover:text-[#5B2A45] transition-colors">
                    {category}
                  </h3>
                  <span className="text-xs text-[#222222]/50 whitespace-nowrap">{countLabel}</span>
                </div>
                <p className="text-xs text-[#222222]/65 mt-1">{subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#222222]/10">
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#B8975A] font-medium">
              Just Arrived
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#222222]">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/shop?filter=new"
            className="text-sm text-[#5B2A45] hover:text-[#451F34] inline-flex items-center gap-1.5 border-b border-transparent hover:border-[#5B2A45] pb-0.5 transition-colors whitespace-nowrap"
          >
            <span>Shop all new arrivals</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Bestsellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#222222]/10">
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#B8975A] font-medium">
              Most Loved
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#222222]">
              Alora Bestsellers
            </h2>
          </div>
          <Link
            to="/shop?filter=bestsellers"
            className="text-sm text-[#5B2A45] hover:text-[#451F34] inline-flex items-center gap-1.5 border-b border-transparent hover:border-[#5B2A45] pb-0.5 transition-colors whitespace-nowrap"
          >
            <span>Shop all bestsellers</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Delivery Promise */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
        <div className="border-t border-b border-[#222222]/12 py-12 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div className="space-y-2.5">
            <Truck className="w-5 h-5 text-[#5B2A45] stroke-[1.6]" aria-hidden="true" />
            <h3 className="font-serif text-lg text-[#222222]">Home Delivery Across India</h3>
            <p className="text-sm text-[#222222]/70 leading-relaxed">
              Dispatched within 24 hours in steam-pressed boutique packaging. Free above ₹2,999.
            </p>
          </div>
          <div className="space-y-2.5">
            <Wallet className="w-5 h-5 text-[#5B2A45] stroke-[1.6]" aria-hidden="true" />
            <h3 className="font-serif text-lg text-[#222222]">Cash on Delivery</h3>
            <p className="text-sm text-[#222222]/70 leading-relaxed">
              Pay comfortably at your doorstep with zero extra COD charges on all demo orders.
            </p>
          </div>
          <div className="space-y-2.5">
            <RefreshCw className="w-5 h-5 text-[#5B2A45] stroke-[1.6]" aria-hidden="true" />
            <h3 className="font-serif text-lg text-[#222222]">14-Day Easy Exchange</h3>
            <p className="text-sm text-[#222222]/70 leading-relaxed">
              Need a different fit? Schedule a complimentary doorstep size exchange or return.
            </p>
          </div>
          <div className="space-y-2.5">
            <ShieldCheck className="w-5 h-5 text-[#5B2A45] stroke-[1.6]" aria-hidden="true" />
            <h3 className="font-serif text-lg text-[#222222]">Tailored Care Guarantee</h3>
            <p className="text-sm text-[#222222]/70 leading-relaxed">
              Every dress undergoes a 3-point seam and fabric check before leaving our atelier.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
