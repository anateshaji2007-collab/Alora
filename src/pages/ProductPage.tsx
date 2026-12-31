import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Heart,
  MapPin,
  Ruler,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import DressImage from '../components/DressImage';
import ProductCard from '../components/ProductCard';
import SizeGuideModal from '../components/SizeGuideModal';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import type { DressSize } from '../types';
import { estimateDeliveryByPin, formatINR, type PinEstimate } from '../utils/format';

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, isWishlisted, toggleWishlist } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<DressSize | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const [pinInput, setPinInput] = useState('');
  const [pinResult, setPinResult] = useState<PinEstimate | null>(null);
  const [pinError, setPinError] = useState<string | null>(null);

  useEffect(() => {
    setActiveSlideIndex(0);
    setSelectedSize(product?.sizes.includes('M') ? 'M' : product?.sizes[0] || null);
    setSizeError(false);
    setPinError(null);
  }, [slug, product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#222222]">Dress not found</h1>
        <p className="text-sm text-[#222222]/65 mt-3">
          This piece may have moved to another seasonal edit.
        </p>
        <Link
          to="/shop"
          className="inline-block mt-6 px-6 py-3 bg-[#5B2A45] text-[#FAF7F2] text-sm font-medium hover:bg-[#451F34] transition-colors"
        >
          Back to Collection
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const activeSlide = product.images[activeSlideIndex] || product.images[0];

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id,
  )
    .concat(PRODUCTS.filter((p) => p.category !== product.category && p.isBestseller))
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product.id, selectedSize, 1, true);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product.id, selectedSize, 1, false);
    navigate('/checkout');
  };

  const handleCheckPin = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = pinInput.trim();
    if (!/^[1-9]\d{5}$/.test(cleaned)) {
      setPinResult(null);
      setPinError('Enter a valid 6-digit Indian PIN code (e.g. 560038).');
      return;
    }
    setPinError(null);
    setPinResult(estimateDeliveryByPin(cleaned));
  };

  const stockLabel =
    product.stockStatus === 'Low Stock'
      ? `Low Stock — only ${product.stockCount} left`
      : product.stockStatus === 'Made to Order'
        ? 'Made to Order — ships in 5–7 business days'
        : 'In Stock — ready to dispatch';

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 pb-24 lg:pb-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[#222222]/60 mb-8 flex items-center gap-2 flex-wrap">
        <Link to="/" className="hover:text-[#5B2A45]">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/shop" className="hover:text-[#5B2A45]">Shop</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-[#5B2A45]">
          {product.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#222222]">{product.name}</span>
      </nav>

      {/* Main PDP Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex sm:flex-col gap-3 sm:w-24 shrink-0 overflow-x-auto sm:overflow-visible">
            {product.images.map((slide, idx) => {
              const active = idx === activeSlideIndex;
              return (
                <button
                  key={slide.viewLabel}
                  type="button"
                  onClick={() => setActiveSlideIndex(idx)}
                  aria-label={`View ${slide.viewLabel}`}
                  aria-pressed={active}
                  className={`relative w-20 sm:w-full aspect-[3/4] overflow-hidden bg-[#F2ECE1] shrink-0 border-2 transition-colors cursor-pointer ${
                    active ? 'border-[#5B2A45]' : 'border-transparent hover:border-[#B8975A]'
                  }`}
                >
                  <DressImage
                    src={slide.src}
                    alt={slide.alt}
                    toneFilter={idx < 2 ? product.toneFilter : undefined}
                    objectPosition={slide.objectPosition}
                    scale={slide.scale}
                    className="w-full h-full"
                  />
                </button>
              );
            })}
          </div>

          {/* Primary Showcase */}
          <div className="flex-1 aspect-[3/4] bg-[#F2ECE1] overflow-hidden relative">
            <DressImage
              src={activeSlide.src}
              alt={activeSlide.alt}
              loading="eager"
              toneFilter={activeSlideIndex < 2 ? product.toneFilter : undefined}
              objectPosition={activeSlide.objectPosition}
              scale={activeSlide.scale}
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#222222]/60">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.color}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#B8975A] text-[#B8975A]" aria-hidden="true" />
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>

            <h1 className="mt-2.5 font-serif text-3xl sm:text-4xl leading-tight text-[#222222]">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-medium text-[#222222]">
                {formatINR(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-[#222222]/45 line-through">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
              <span className="text-xs text-[#222222]/55">Inclusive of all taxes</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#222222]/80">
              {product.shortDescription}
            </p>
          </div>

          {/* Size Selection */}
          <div className="pt-5 border-t border-[#222222]/10">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#222222]">
                Select Size
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs text-[#5B2A45] hover:underline underline-offset-4 cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Size Guide</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    aria-pressed={active}
                    className={`min-w-[52px] h-11 px-4 text-sm font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#5B2A45] text-[#FAF7F2] border-[#5B2A45]'
                        : 'border-[#222222]/25 text-[#222222] hover:border-[#5B2A45]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            {sizeError && (
              <p className="mt-2 text-xs text-[#5B2A45]" role="alert">
                Please select a size to continue.
              </p>
            )}

            <p
              className={`mt-3 text-xs font-medium ${
                product.stockStatus === 'Low Stock' ? 'text-[#5B2A45]' : 'text-[#222222]/75'
              }`}
            >
              {stockLabel}
            </p>
          </div>

          {/* Primary Actions */}
          <div className="space-y-3">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 py-3.5 px-6 bg-[#5B2A45] text-[#FAF7F2] hover:bg-[#451F34] text-sm font-medium tracking-wide flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 stroke-[1.7]" aria-hidden="true" />
                <span>Add to Bag</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={saved}
                className={`w-12 h-12 border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  saved
                    ? 'border-[#5B2A45] bg-[#5B2A45]/5 text-[#5B2A45]'
                    : 'border-[#222222]/25 text-[#222222] hover:border-[#5B2A45]'
                }`}
              >
                <Heart className={`w-4 h-4 ${saved ? 'fill-[#5B2A45]' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full py-3 px-6 border border-[#222222] text-[#222222] hover:bg-[#222222] hover:text-[#FAF7F2] text-sm font-medium transition-colors cursor-pointer"
            >
              Proceed to Checkout (COD Demo)
            </button>
          </div>

          {/* Delivery PIN Estimator */}
          <div className="pt-5 border-t border-[#222222]/10 space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#222222]">
              <MapPin className="w-3.5 h-3.5 text-[#B8975A]" aria-hidden="true" />
              <span>Check Home Delivery Estimate</span>
            </div>
            <form onSubmit={handleCheckPin} className="flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 6-digit PIN code"
                aria-label="Enter 6-digit PIN code"
                className="flex-1 bg-white/70 border border-[#222222]/20 px-3.5 py-2.5 text-sm text-[#222222] placeholder:text-[#222222]/45 tabular-nums focus:border-[#5B2A45] focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 border border-[#5B2A45] text-[#5B2A45] hover:bg-[#5B2A45] hover:text-[#FAF7F2] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                Check
              </button>
            </form>
            {pinError && (
              <p className="text-xs text-[#5B2A45]" role="alert">
                {pinError}
              </p>
            )}
            {pinResult && (
              <div className="bg-[#F2ECE1] p-3.5 text-xs text-[#222222]/85 space-y-1">
                <p className="font-medium text-[#222222] flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#5B2A45]" aria-hidden="true" />
                  <span>Estimated delivery: {pinResult.windowLabel}</span>
                </p>
                <p className="text-[#222222]/70">
                  {pinResult.regionLabel} · Cash on Delivery available · Easy 14-day exchange
                </p>
              </div>
            )}
          </div>

          {/* Description & Details */}
          <div className="pt-5 border-t border-[#222222]/10 space-y-4">
            <h2 className="font-serif text-xl text-[#222222]">Design &amp; Craft</h2>
            <p className="text-sm leading-relaxed text-[#222222]/80">{product.description}</p>
            <ul className="space-y-1.5 text-sm text-[#222222]/80">
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B8975A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <dl className="pt-4 border-t border-[#222222]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <dt className="text-[#222222]/55 uppercase tracking-[0.08em]">Fabric</dt>
                <dd className="text-[#222222] mt-1">{product.fabric}</dd>
              </div>
              <div>
                <dt className="text-[#222222]/55 uppercase tracking-[0.08em]">Fit</dt>
                <dd className="text-[#222222] mt-1">{product.fit}</dd>
              </div>
              <div>
                <dt className="text-[#222222]/55 uppercase tracking-[0.08em]">Length</dt>
                <dd className="text-[#222222] mt-1">{product.length}</dd>
              </div>
              <div>
                <dt className="text-[#222222]/55 uppercase tracking-[0.08em]">Care</dt>
                <dd className="text-[#222222] mt-1">{product.care}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Related Dresses */}
      <section className="mt-20 sm:mt-24 pt-12 border-t border-[#222222]/10">
        <h2 className="font-serif text-3xl text-[#222222] mb-8">You May Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Add Bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-sm border-t border-[#222222]/12 px-4 py-3 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-serif text-sm text-[#222222] truncate">{product.name}</p>
          <p className="text-sm font-medium text-[#222222] tabular-nums">{formatINR(product.price)}</p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="px-5 py-2.5 bg-[#5B2A45] text-[#FAF7F2] text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          Add to Bag
        </button>
      </div>

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
}
