import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import { formatINR } from '../utils/format';
import DressImage from './DressImage';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { isWishlisted, toggleWishlist, addToCart } = useStore();
  const saved = isWishlisted(product.id);
  const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];

  const metaTag = product.isNewArrival
    ? 'New Arrival'
    : product.isBestseller
      ? 'Bestseller'
      : product.stockStatus === 'Low Stock'
        ? 'Low Stock'
        : null;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E8ECE6]">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full focus-visible:outline-offset-[-2px]"
          aria-label={`View ${product.name}`}
        >
          <DressImage
            src={product.images[0].src}
            alt={product.name}
            toneFilter={product.toneFilter}
            className="w-full h-full group-hover:scale-[1.03]"
          />
        </Link>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-[#F5F7F4]/90 text-[#1B2420] hover:bg-[#F5F7F4] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 stroke-[1.6] transition-colors ${
              saved ? 'fill-[#1E4A3E] text-[#1E4A3E]' : 'text-[#1B2420]'
            }`}
            aria-hidden="true"
          />
        </button>

        {/* Quiet Quick Add bar revealed on hover / focus-within */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-200 ease-out">
          <button
            type="button"
            onClick={() => addToCart(product.id, defaultSize, 1, true)}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#F5F7F4]/95 hover:bg-[#1E4A3E] text-[#1B2420] hover:text-[#F5F7F4] text-xs font-medium tracking-wide transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 stroke-[1.7]" aria-hidden="true" />
            <span>Quick Add · {defaultSize}</span>
          </button>
        </div>
      </div>

      {/* Clean unboxed editorial metadata */}
      <div className="pt-4 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs text-[#1B2420]/60">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.color}</span>
          {metaTag && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#1E4A3E]">{metaTag}</span>
            </>
          )}
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="mt-1.5 font-serif text-lg leading-snug text-[#1B2420] group-hover:text-[#1E4A3E] transition-colors"
        >
          {product.name}
        </Link>

        <div className="mt-auto pt-2 flex items-baseline gap-2.5 tabular-nums">
          <span className="text-[15px] font-medium text-[#1B2420]">
            {formatINR(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-[#1B2420]/45 line-through">
              {formatINR(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
