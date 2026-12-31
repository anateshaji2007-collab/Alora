import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { FREE_SHIPPING_THRESHOLD } from '../data/storeContent';
import { formatINR } from '../utils/format';
import DressImage from './DressImage';

export default function CartDrawer() {
  const {
    cart,
    isCartDrawerOpen,
    setCartDrawerOpen,
    getProductById,
    updateCartQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingFee,
    grandTotal,
  } = useStore();

  useEffect(() => {
    if (!isCartDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartDrawerOpen, setCartDrawerOpen]);

  if (!isCartDrawerOpen) return null;

  const netSubtotal = subtotal - discountAmount;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - netSubtotal);
  const progressPct = Math.min(100, (netSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={() => setCartDrawerOpen(false)}
        className="absolute inset-0 bg-[#1B2420]/40 transition-opacity cursor-pointer"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-[#F5F7F4] h-full flex flex-col border-l border-[#1B2420]/15">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#1B2420]/10">
          <h2 className="font-serif text-xl text-[#1B2420]">Your Bag</h2>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close bag drawer"
            className="w-9 h-9 flex items-center justify-center text-[#1B2420]/70 hover:text-[#1B2420] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {cart.length > 0 && (
          <div className="px-6 py-3.5 bg-[#E8ECE6] border-b border-[#1B2420]/10">
            <p className="text-xs text-[#1B2420]/80">
              {remainingForFreeShipping === 0
                ? 'Your order qualifies for complimentary home delivery.'
                : `Add ${formatINR(remainingForFreeShipping)} more for complimentary home delivery.`}
            </p>
            <div className="mt-2 h-1 bg-[#1B2420]/10 overflow-hidden">
              <div
                className="h-full bg-[#A88255] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#A88255] stroke-[1.3] mb-4" aria-hidden="true" />
              <p className="font-serif text-xl text-[#1B2420]">Your bag is empty</p>
              <p className="text-sm text-[#1B2420]/65 mt-2 max-w-xs">
                Explore our seasonal dresses crafted for calm, effortless dressing.
              </p>
              <Link
                to="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className="mt-6 px-6 py-3 bg-[#1E4A3E] text-[#F5F7F4] text-sm font-medium hover:bg-[#15362D] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#1B2420]/10">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={`${item.productId}-${item.size}`} className="py-5 flex gap-4">
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={() => setCartDrawerOpen(false)}
                      className="w-20 aspect-[3/4] bg-[#E8ECE6] shrink-0 overflow-hidden"
                    >
                      <DressImage
                        src={product.images[0].src}
                        alt={product.name}
                        toneFilter={product.toneFilter}
                        className="w-full h-full"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="font-serif text-base text-[#1B2420] hover:text-[#1E4A3E] leading-snug"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.size)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-[#1B2420]/45 hover:text-[#1E4A3E] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-[#1B2420]/60 mt-1">
                        Size {item.size} · {product.color}
                      </p>

                      <div className="mt-auto pt-3 flex items-center justify-between">
                        <div className="flex items-center border border-[#1B2420]/20">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.size, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#1B2420] hover:bg-[#E8ECE6] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.size, item.quantity + 1)
                            }
                            aria-label={`Increase quantity of ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#1B2420] hover:bg-[#E8ECE6] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-medium tabular-nums text-[#1B2420]">
                          {formatINR(product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="border-t border-[#1B2420]/10 px-6 py-5 bg-[#F5F7F4] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#1B2420]/70">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#1E4A3E]">
                  <span>Coupon Discount</span>
                  <span className="tabular-nums">−{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#1B2420]/70">
                <span>Home Delivery</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#1B2420]/10 font-medium text-[#1B2420]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatINR(grandTotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <Link
                to="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="py-3 px-4 border border-[#1B2420]/25 text-center text-sm font-medium text-[#1B2420] hover:border-[#1E4A3E] hover:text-[#1E4A3E] transition-colors"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="py-3 px-4 bg-[#1E4A3E] text-center text-sm font-medium text-[#F5F7F4] hover:bg-[#15362D] transition-colors"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
