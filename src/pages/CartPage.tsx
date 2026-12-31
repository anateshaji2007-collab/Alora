import { useState, type FormEvent } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import DressImage from '../components/DressImage';
import { useStore } from '../context/StoreContext';
import { AVAILABLE_COUPONS, FREE_SHIPPING_THRESHOLD } from '../data/storeContent';
import { formatINR } from '../utils/format';

export default function CartPage() {
  const {
    cart,
    getProductById,
    updateCartQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingFee,
    codFee,
    grandTotal,
    appliedCouponCode,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; message: string } | null>(
    null,
  );

  const handleApplyCoupon = (e: FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="page-enter max-w-2xl mx-auto px-4 py-24 text-center">
        <ShoppingBag className="w-12 h-12 text-[#B8975A] stroke-[1.3] mx-auto mb-5" aria-hidden="true" />
        <h1 className="font-serif text-3xl sm:text-4xl text-[#222222]">Your bag is empty</h1>
        <p className="text-sm text-[#222222]/65 mt-3 max-w-md mx-auto leading-relaxed">
          Browse our casual linens, evening silks, ethnic Anarkalis, office midis, and bridal gowns
          to begin your order.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 bg-[#5B2A45] text-[#FAF7F2] text-sm font-medium hover:bg-[#451F34] transition-colors"
        >
          <span>Browse Collection</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discountAmount));

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="pb-6 border-b border-[#222222]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#B8975A] font-medium">
            Shopping Bag
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-[#222222]">Review Your Order</h1>
        </div>
        <Link
          to="/shop"
          className="text-sm text-[#5B2A45] hover:underline underline-offset-4 whitespace-nowrap"
        >
          Continue Shopping
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Cart Items */}
        <div className="lg:col-span-8">
          <ul className="divide-y divide-[#222222]/10 border-b border-[#222222]/10">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="py-6 flex flex-col sm:flex-row gap-5"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="w-24 sm:w-28 aspect-[3/4] bg-[#F2ECE1] overflow-hidden shrink-0"
                  >
                    <DressImage
                      src={product.images[0].src}
                      alt={product.name}
                      toneFilter={product.toneFilter}
                      className="w-full h-full"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#222222]/60">
                          {product.category} · {product.color}
                        </p>
                        <Link
                          to={`/product/${product.slug}`}
                          className="mt-1 block font-serif text-xl text-[#222222] hover:text-[#5B2A45] transition-colors"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-xs text-[#222222]/70">Size: {item.size}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.size)}
                        aria-label={`Remove ${product.name}`}
                        className="p-2 text-[#222222]/50 hover:text-[#5B2A45] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div className="flex items-center border border-[#222222]/20">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.size, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-9 h-9 flex items-center justify-center hover:bg-[#F2ECE1] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.size, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-9 h-9 flex items-center justify-center hover:bg-[#F2ECE1] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <p className="text-base font-medium text-[#222222]">
                          {formatINR(product.price * item.quantity)}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-xs text-[#222222]/55">
                            {formatINR(product.price)} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Coupon & Summary */}
        <aside className="lg:col-span-4 bg-[#F2ECE1]/75 border border-[#222222]/10 p-6 sm:p-7 space-y-6 lg:sticky lg:top-24">
          <h2 className="font-serif text-2xl text-[#222222]">Order Summary</h2>

          {/* Coupon Form */}
          <div className="space-y-2.5 pb-5 border-b border-[#222222]/10">
            <label
              htmlFor="coupon-input"
              className="text-xs font-medium uppercase tracking-[0.1em] text-[#222222]/75 flex items-center gap-1.5"
            >
              <Tag className="w-3.5 h-3.5 text-[#B8975A]" aria-hidden="true" />
              <span>Coupon Code</span>
            </label>

            {appliedCouponCode ? (
              <div className="flex items-center justify-between bg-[#FAF7F2] border border-[#5B2A45]/30 px-3.5 py-2.5 text-sm">
                <span className="font-medium text-[#5B2A45]">{appliedCouponCode} applied</span>
                <button
                  type="button"
                  onClick={() => {
                    removeCoupon();
                    setCouponFeedback(null);
                  }}
                  aria-label="Remove coupon"
                  className="text-[#222222]/60 hover:text-[#5B2A45] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  id="coupon-input"
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter code (e.g. ALORA10)"
                  className="flex-1 min-w-0 bg-[#FAF7F2] border border-[#222222]/20 px-3 py-2 text-sm text-[#222222] placeholder:text-[#222222]/45 focus:border-[#5B2A45] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 border border-[#5B2A45] text-[#5B2A45] hover:bg-[#5B2A45] hover:text-[#FAF7F2] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  Apply
                </button>
              </form>
            )}

            {couponFeedback && (
              <p
                role="status"
                className={`text-xs ${couponFeedback.ok ? 'text-[#5B2A45]' : 'text-[#8C2D2D]'}`}
              >
                {couponFeedback.message}
              </p>
            )}

            <div className="pt-1 space-y-1">
              <p className="text-[11px] text-[#222222]/55">Available demo codes:</p>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {AVAILABLE_COUPONS.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => {
                      const res = applyCoupon(c.code);
                      setCouponFeedback(res);
                    }}
                    className="text-xs text-[#5B2A45] hover:underline underline-offset-2 cursor-pointer"
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Price Breakdown */}
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between text-[#222222]/75">
              <dt>Bag Subtotal</dt>
              <dd className="tabular-nums">{formatINR(subtotal)}</dd>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#5B2A45]">
                <dt>Coupon Savings ({appliedCouponCode})</dt>
                <dd className="tabular-nums">−{formatINR(discountAmount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-[#222222]/75">
              <dt>Home Delivery</dt>
              <dd className="tabular-nums">
                {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
              </dd>
            </div>
            <div className="flex justify-between text-[#222222]/75">
              <dt>Cash on Delivery Fee</dt>
              <dd className="tabular-nums">{codFee === 0 ? 'Free' : formatINR(codFee)}</dd>
            </div>
            <div className="pt-3 border-t border-[#222222]/15 flex justify-between text-base font-medium text-[#222222]">
              <dt>Total Payable</dt>
              <dd className="tabular-nums">{formatINR(grandTotal)}</dd>
            </div>
          </dl>

          {remainingForFreeShipping > 0 && (
            <p className="text-xs text-[#222222]/65">
              Add {formatINR(remainingForFreeShipping)} more to unlock complimentary shipping.
            </p>
          )}

          <Link
            to="/checkout"
            className="w-full py-3.5 px-6 bg-[#5B2A45] text-[#FAF7F2] hover:bg-[#451F34] text-sm font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <p className="text-xs text-[#222222]/55 leading-relaxed">
            Demo store · Checkout simulates Cash on Delivery only and never collects card details.
          </p>
        </aside>
      </div>
    </div>
  );
}
