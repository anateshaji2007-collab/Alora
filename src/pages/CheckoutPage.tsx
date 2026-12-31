import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Info, Truck, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import DressImage from '../components/DressImage';
import { useStore } from '../context/StoreContext';
import { DELIVERY_SLOTS } from '../data/storeContent';
import type { OrderAddress, OrderRecord } from '../types';
import { formatINR } from '../utils/format';

type FieldErrors = Partial<Record<keyof OrderAddress, string>>;

const INITIAL_ADDRESS: OrderAddress = {
  fullName: '',
  phone: '',
  email: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  pinCode: '',
};

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'West Bengal',
];

export default function CheckoutPage() {
  const {
    cart,
    getProductById,
    subtotal,
    discountAmount,
    shippingFee,
    codFee,
    grandTotal,
    appliedCouponCode,
    placeOrder,
  } = useStore();

  const [address, setAddress] = useState<OrderAddress>(INITIAL_ADDRESS);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(DELIVERY_SLOTS[0].id);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const validate = (): FieldErrors => {
    const errs: FieldErrors = {};
    if (address.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    if (!/^[6-9]\d{9}$/.test(address.phone.trim())) {
      errs.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email.trim())) {
      errs.email = 'Enter a valid email address for order confirmation.';
    }
    if (address.addressLine1.trim().length < 5) {
      errs.addressLine1 = 'Please enter your house number and street address.';
    }
    if (address.city.trim().length < 2) {
      errs.city = 'Please enter your city.';
    }
    if (!address.state.trim()) {
      errs.state = 'Please select your state.';
    }
    if (!/^[1-9]\d{5}$/.test(address.pinCode.trim())) {
      errs.pinCode = 'Enter a valid 6-digit PIN code.';
    }
    return errs;
  };

  const handleChange = (field: keyof OrderAddress, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const slot = DELIVERY_SLOTS.find((s) => s.id === selectedSlotId) || DELIVERY_SLOTS[0];
    const order = placeOrder(address, `${slot.label} (${slot.time})`);
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Confirmation View
  if (confirmedOrder) {
    return (
      <div className="page-enter max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="bg-[#F5F7F4] border border-[#1B2420]/15 p-8 sm:p-12 text-center">
          <CheckCircle2
            className="w-12 h-12 text-[#1E4A3E] stroke-[1.5] mx-auto mb-5"
            aria-hidden="true"
          />
          <p className="text-xs uppercase tracking-[0.14em] text-[#A88255] font-medium">
            Demo Order Confirmed
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1B2420]">
            Thank you, {confirmedOrder.address.fullName}
          </h1>
          <p className="mt-3 text-sm text-[#1B2420]/75 max-w-md mx-auto leading-relaxed">
            Your simulated Cash on Delivery order has been saved locally in your browser.
            No payment was charged.
          </p>

          <div className="mt-8 py-5 border-y border-[#1B2420]/10 grid grid-cols-1 sm:grid-cols-3 gap-5 text-left text-sm">
            <div>
              <p className="text-xs text-[#1B2420]/55 uppercase tracking-[0.08em]">Order ID</p>
              <p className="mt-1 font-medium text-[#1E4A3E] tabular-nums">{confirmedOrder.id}</p>
            </div>
            <div>
              <p className="text-xs text-[#1B2420]/55 uppercase tracking-[0.08em]">
                Estimated Delivery
              </p>
              <p className="mt-1 text-[#1B2420]">{confirmedOrder.estimatedDelivery}</p>
            </div>
            <div>
              <p className="text-xs text-[#1B2420]/55 uppercase tracking-[0.08em]">
                Cash on Delivery Total
              </p>
              <p className="mt-1 font-medium text-[#1B2420] tabular-nums">
                {formatINR(confirmedOrder.total)}
              </p>
            </div>
          </div>

          <div className="mt-6 text-left text-sm text-[#1B2420]/80 space-y-1.5">
            <p className="font-medium text-[#1B2420]">Delivery Address</p>
            <p>
              {confirmedOrder.address.addressLine1}
              {confirmedOrder.address.addressLine2 ? `, ${confirmedOrder.address.addressLine2}` : ''}
            </p>
            <p>
              {confirmedOrder.address.city}, {confirmedOrder.address.state} —{' '}
              {confirmedOrder.address.pinCode}
            </p>
            <p className="text-xs text-[#1B2420]/60 pt-1">
              Slot: {confirmedOrder.deliverySlot} · Phone: +91 {confirmedOrder.address.phone}
            </p>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to={`/track-order?id=${encodeURIComponent(confirmedOrder.id)}`}
              className="w-full sm:w-auto px-7 py-3.5 bg-[#1E4A3E] text-[#F5F7F4] hover:bg-[#15362D] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Track Order Status</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/shop"
              className="w-full sm:w-auto px-7 py-3.5 border border-[#1B2420]/25 text-[#1B2420] hover:border-[#1E4A3E] hover:text-[#1E4A3E] text-sm font-medium transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Empty cart redirect notice
  if (cart.length === 0) {
    return (
      <div className="page-enter max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#1B2420]">Nothing to check out yet</h1>
        <p className="text-sm text-[#1B2420]/65 mt-3">
          Add a dress to your shopping bag before proceeding to delivery details.
        </p>
        <Link
          to="/shop"
          className="inline-block mt-6 px-7 py-3 bg-[#1E4A3E] text-[#F5F7F4] text-sm font-medium hover:bg-[#15362D] transition-colors"
        >
          Explore Dresses
        </Link>
      </div>
    );
  }

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Demo Store Notice */}
      <div className="mb-8 px-4 py-3.5 bg-[#E3DDD1] border border-[#A88255]/45 flex items-start gap-3 text-sm text-[#1B2420]">
        <Info className="w-4 h-4 text-[#1E4A3E] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="font-medium">Demo Store Notice:</strong> This is a demonstration
          boutique storefront. Orders are saved locally in your browser via simulated Cash on
          Delivery — please do not enter real sensitive data. Card details are never collected.
        </p>
      </div>

      <div className="pb-6 border-b border-[#1B2420]/10">
        <p className="text-xs tracking-[0.14em] uppercase text-[#A88255] font-medium">
          Home Delivery
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1B2420]">Checkout</h1>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
      >
        {/* Left Form Sections */}
        <div className="lg:col-span-7 space-y-10">
          {/* 1. Delivery Address */}
          <section className="space-y-5">
            <h2 className="font-serif text-2xl text-[#1B2420]">1. Delivery Address</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-xs font-medium text-[#1B2420]/80 mb-1.5">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  value={address.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  className="w-full bg-white/80 border border-[#1B2420]/20 px-3.5 py-2.5 text-sm text-[#1B2420] focus:border-[#1E4A3E] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#8C2D2D]" role="alert">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-[#1B2420]/80 mb-1.5">
                  Mobile Number (10 digits) *
                </label>
                <input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  autoComplete="tel"
                  value={address.phone}
                  onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, ''))}
                  placeholder="9876543210"
                  className="w-full bg-white/80 border border-[#1B2420]/20 px-3.5 py-2.5 text-sm text-[#1B2420] tabular-nums focus:border-[#1E4A3E] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#8C2D2D]" role="alert">{errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-[#1B2420]/80 mb-1.5">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={address.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-white/80 border border-[#1B2420]/20 px-3.5 py-2.5 text-sm text-[#1B2420] focus:border-[#1E4A3E] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#8C2D2D]" role="alert">{errors.email}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="addressLine1" className="block text-xs font-medium text-[#1B2420]/80 mb-1.5">
                  Flat / House No., Building, Street *
                </label>
                <input
                  id="addressLine1"
                  type="text"
                  autoComplete="address-line1"
                  value={address.addressLine1}
                  onChange={(e) => handleChange('addressLine1', e.target.value)}
                  className="w-full bg-white/80 border border-[#1B2420]/20 px-3.5 py-2.5 text-sm text-[#1B2420] focus:border-[#1E4A3E] focus:outline-none"
                />
                {errors.addressLine1 && (
                  <p className="mt-1 text-xs text-[#8C2D2D]" role="alert">{errors.addressLine1}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="addressLine2" className="block text-xs font-medium text-[#1B2420]/80 mb-1.5">
                  Area / Landmark (Optional)
                </label>
                <input
                  id="addressLine2"
                  type="text"
                  autoComplete="address-line2"
                  value={address.addressLine2}
                  onChange={(e) => handleChange('addressLine2', e.target.value)}
                  className="w-full bg-white/80 border border-[#1B2420]/20 px-3.5 py-2.5 text-sm text-[#1B2420] focus:border-[#1E4A3E] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-medium text-[#1B2420]/80 mb-1.5">
                  City *
                </label>
                <input
                  id="city"
                  type="text"
                  autoComplete="address-level2"
                  value={address.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  className="w-full bg-white/80 border border-[#1B2420]/20 px-3.5 py-2.5 text-sm text-[#1B2420] focus:border-[#1E4A3E] focus:outline-none"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-[#8C2D2D]" role="alert">{errors.city}</p>
                )}
              </div>

              <div>
                <label htmlFor="state" className="block text-xs font-medium text-[#1B2420]/80 mb-1.5">
                  State *
                </label>
                <select
                  id="state"
                  value={address.state}
                  onChange={(e) => handleChange('state', e.target.value)}
                  className="w-full bg-white/80 border border-[#1B2420]/20 px-3.5 py-2.5 text-sm text-[#1B2420] focus:border-[#1E4A3E] focus:outline-none"
                >
                  <option value="">Select state</option>
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                {errors.state && (
                  <p className="mt-1 text-xs text-[#8C2D2D]" role="alert">{errors.state}</p>
                )}
              </div>

              <div>
                <label htmlFor="pinCode" className="block text-xs font-medium text-[#1B2420]/80 mb-1.5">
                  PIN Code *
                </label>
                <input
                  id="pinCode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  autoComplete="postal-code"
                  value={address.pinCode}
                  onChange={(e) => handleChange('pinCode', e.target.value.replace(/\D/g, ''))}
                  placeholder="560038"
                  className="w-full bg-white/80 border border-[#1B2420]/20 px-3.5 py-2.5 text-sm text-[#1B2420] tabular-nums focus:border-[#1E4A3E] focus:outline-none"
                />
                {errors.pinCode && (
                  <p className="mt-1 text-xs text-[#8C2D2D]" role="alert">{errors.pinCode}</p>
                )}
              </div>
            </div>
          </section>

          {/* 2. Delivery Slot */}
          <section className="pt-8 border-t border-[#1B2420]/10 space-y-4">
            <h2 className="font-serif text-2xl text-[#1B2420] flex items-center gap-2.5">
              <Truck className="w-5 h-5 text-[#A88255] stroke-[1.6]" aria-hidden="true" />
              <span>2. Preferred Delivery Slot</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {DELIVERY_SLOTS.map((slot) => {
                const active = selectedSlotId === slot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setSelectedSlotId(slot.id)}
                    aria-pressed={active}
                    className={`p-4 border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1E4A3E] bg-[#1E4A3E]/5'
                        : 'border-[#1B2420]/20 bg-white/60 hover:border-[#1E4A3E]/60'
                    }`}
                  >
                    <p className="text-sm font-medium text-[#1B2420]">{slot.label}</p>
                    <p className="text-xs text-[#1E4A3E] mt-1 tabular-nums">{slot.time}</p>
                    <p className="text-[11px] text-[#1B2420]/60 mt-1">{slot.note}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Payment Method (COD only) */}
          <section className="pt-8 border-t border-[#1B2420]/10 space-y-4">
            <h2 className="font-serif text-2xl text-[#1B2420] flex items-center gap-2.5">
              <Wallet className="w-5 h-5 text-[#A88255] stroke-[1.6]" aria-hidden="true" />
              <span>3. Payment Method</span>
            </h2>

            <div className="p-5 border border-[#1E4A3E] bg-[#1E4A3E]/5 flex items-start gap-3.5">
              <input
                type="radio"
                id="cod-method"
                name="paymentMethod"
                checked
                readOnly
                className="mt-1 accent-[#1E4A3E]"
              />
              <label htmlFor="cod-method" className="text-sm">
                <span className="font-medium text-[#1B2420] block">
                  Cash on Delivery (Demo)
                </span>
                <span className="text-xs text-[#1B2420]/70 block mt-1 leading-relaxed">
                  Simulated payment on delivery with zero extra fee. No credit card, debit card, or
                  UPI information is collected on this demo website.
                </span>
              </label>
            </div>
          </section>
        </div>

        {/* Right Order Summary */}
        <aside className="lg:col-span-5 bg-[#E8ECE6]/75 border border-[#1B2420]/10 p-6 sm:p-7 space-y-6 lg:sticky lg:top-24">
          <h2 className="font-serif text-2xl text-[#1B2420]">Order Summary</h2>

          <ul className="divide-y divide-[#1B2420]/10 max-h-80 overflow-y-auto pr-1">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <li key={`${item.productId}-${item.size}`} className="py-3.5 flex gap-3.5">
                  <div className="w-16 aspect-[3/4] bg-[#F5F7F4] shrink-0 overflow-hidden">
                    <DressImage
                      src={product.images[0].src}
                      alt={product.name}
                      toneFilter={product.toneFilter}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-sm text-[#1B2420] leading-snug">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#1B2420]/60 mt-0.5">
                      Size {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-[#1B2420] tabular-nums shrink-0">
                    {formatINR(product.price * item.quantity)}
                  </span>
                </li>
              );
            })}
          </ul>

          <dl className="pt-4 border-t border-[#1B2420]/10 space-y-2.5 text-sm">
            <div className="flex justify-between text-[#1B2420]/75">
              <dt>Subtotal</dt>
              <dd className="tabular-nums">{formatINR(subtotal)}</dd>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#1E4A3E]">
                <dt>Coupon ({appliedCouponCode})</dt>
                <dd className="tabular-nums">−{formatINR(discountAmount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-[#1B2420]/75">
              <dt>Home Delivery</dt>
              <dd className="tabular-nums">
                {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
              </dd>
            </div>
            <div className="flex justify-between text-[#1B2420]/75">
              <dt>Cash on Delivery</dt>
              <dd className="tabular-nums">{codFee === 0 ? 'Free' : formatINR(codFee)}</dd>
            </div>
            <div className="pt-3 border-t border-[#1B2420]/15 flex justify-between text-base font-medium text-[#1B2420]">
              <dt>Total Due on Delivery</dt>
              <dd className="tabular-nums">{formatINR(grandTotal)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            className="w-full py-3.5 px-6 bg-[#1E4A3E] text-[#F5F7F4] hover:bg-[#15362D] text-sm font-medium tracking-wide transition-colors cursor-pointer"
          >
            Place Demo Order ({formatINR(grandTotal)})
          </button>

          <p className="text-[11px] text-[#1B2420]/55 text-center leading-relaxed">
            By placing this demo order you acknowledge that no real purchase or payment takes place.
          </p>
        </aside>
      </form>
    </div>
  );
}
