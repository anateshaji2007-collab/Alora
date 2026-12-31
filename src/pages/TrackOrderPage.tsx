import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Package,
  Search,
  Sparkles,
  Truck,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import DressImage from '../components/DressImage';
import { useStore } from '../context/StoreContext';
import { ORDER_STEPS } from '../data/storeContent';
import { formatINR, formatShortDate } from '../utils/format';

export default function TrackOrderPage() {
  const { orders, advanceOrderStatus } = useStore();
  const [searchParams] = useSearchParams();
  const paramId = searchParams.get('id') || '';

  const [lookupInput, setLookupInput] = useState(paramId || orders[0]?.id || '');
  const [selectedOrderId, setSelectedOrderId] = useState<string>(paramId || orders[0]?.id || '');
  const [notFoundMessage, setNotFoundMessage] = useState<string | null>(null);

  useEffect(() => {
    if (paramId) {
      setLookupInput(paramId);
      setSelectedOrderId(paramId);
      setNotFoundMessage(null);
    }
  }, [paramId]);

  const activeOrder = orders.find(
    (o) => o.id.toUpperCase() === selectedOrderId.trim().toUpperCase(),
  );

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = lookupInput.trim().toUpperCase();
    const match = orders.find((o) => o.id.toUpperCase() === cleaned);
    if (!match) {
      setNotFoundMessage(`No saved demo order found for "${cleaned}". Try selecting one of your orders below.`);
      return;
    }
    setNotFoundMessage(null);
    setSelectedOrderId(match.id);
  };

  return (
    <div className="page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="pb-8 border-b border-[#1B2420]/10">
        <p className="text-xs tracking-[0.14em] uppercase text-[#A88255] font-medium">
          Simulated Delivery Tracker
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1B2420]">
          Track Your Order
        </h1>
        <p className="mt-3 text-sm text-[#1B2420]/70 max-w-xl leading-relaxed">
          Enter your Alora order ID to follow its journey from our boutique studio to your doorstep.
        </p>

        <form onSubmit={handleLookup} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#1B2420]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value.toUpperCase())}
              placeholder="Order ID (e.g. ALR-204819)"
              aria-label="Enter order ID"
              className="w-full pl-10 pr-4 py-2.5 bg-white/80 border border-[#1B2420]/20 text-sm text-[#1B2420] tabular-nums focus:border-[#1E4A3E] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#1E4A3E] text-[#F5F7F4] hover:bg-[#15362D] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            Track Order
          </button>
        </form>

        {notFoundMessage && (
          <p className="mt-3 text-xs text-[#8C2D2D]" role="alert">
            {notFoundMessage}
          </p>
        )}
      </div>

      {/* Saved Orders Selector */}
      {orders.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <span className="text-xs text-[#1B2420]/60 mr-1">Your saved orders:</span>
          {orders.map((order) => {
            const active = activeOrder?.id === order.id;
            return (
              <button
                key={order.id}
                type="button"
                onClick={() => {
                  setSelectedOrderId(order.id);
                  setLookupInput(order.id);
                  setNotFoundMessage(null);
                }}
                className={`px-3.5 py-1.5 text-xs font-medium border tabular-nums transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1E4A3E] text-[#F5F7F4] border-[#1E4A3E]'
                    : 'border-[#1B2420]/20 text-[#1B2420]/80 hover:border-[#1E4A3E]'
                }`}
              >
                {order.id}
              </button>
            );
          })}
        </div>
      )}

      {/* Active Order Tracker */}
      {activeOrder ? (
        <div className="mt-10 space-y-10">
          {/* Header Meta Strip */}
          <div className="bg-[#E8ECE6]/70 border border-[#1B2420]/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1 text-sm">
              <div>
                <p className="text-xs text-[#1B2420]/55 uppercase tracking-[0.08em]">Order ID</p>
                <p className="mt-1 font-medium text-[#1E4A3E] tabular-nums">{activeOrder.id}</p>
              </div>
              <div>
                <p className="text-xs text-[#1B2420]/55 uppercase tracking-[0.08em]">Placed On</p>
                <p className="mt-1 text-[#1B2420]">{formatShortDate(activeOrder.placedAt)}</p>
              </div>
              <div>
                <p className="text-xs text-[#1B2420]/55 uppercase tracking-[0.08em]">Current Stage</p>
                <p className="mt-1 font-medium text-[#1B2420]">
                  {ORDER_STEPS[activeOrder.statusIndex].step}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#1B2420]/55 uppercase tracking-[0.08em]">Total (COD)</p>
                <p className="mt-1 font-medium text-[#1B2420] tabular-nums">
                  {formatINR(activeOrder.total)}
                </p>
              </div>
            </div>

            {activeOrder.statusIndex < ORDER_STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => advanceOrderStatus(activeOrder.id)}
                className="px-5 py-2.5 border border-[#1E4A3E] text-[#1E4A3E] hover:bg-[#1E4A3E] hover:text-[#F5F7F4] text-xs font-medium transition-colors whitespace-nowrap inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Simulate Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E4A3E] whitespace-nowrap">
                <Sparkles className="w-4 h-4 text-[#A88255]" aria-hidden="true" />
                <span>Delivered</span>
              </span>
            )}
          </div>

          {/* 5-Step Progress Timeline */}
          <div className="py-4">
            <ol className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4 relative">
              {ORDER_STEPS.map((stage, idx) => {
                const isCompleted = idx < activeOrder.statusIndex;
                const isCurrent = idx === activeOrder.statusIndex;
                const isReached = idx <= activeOrder.statusIndex;

                return (
                  <li key={stage.step} className="relative flex md:flex-col items-start gap-4 md:gap-3">
                    <div className="flex items-center gap-3 md:w-full">
                      <span
                        className={`w-9 h-9 flex items-center justify-center shrink-0 border transition-colors ${
                          isReached
                            ? 'bg-[#1E4A3E] border-[#1E4A3E] text-[#F5F7F4]'
                            : 'bg-[#F5F7F4] border-[#1B2420]/25 text-[#1B2420]/45'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="w-4 h-4" aria-hidden="true" />
                        ) : idx === 1 ? (
                          <Package className="w-4 h-4" aria-hidden="true" />
                        ) : idx === 2 || idx === 3 ? (
                          <Truck className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <span className="text-xs font-medium tabular-nums">{idx + 1}</span>
                        )}
                      </span>
                      {idx < ORDER_STEPS.length - 1 && (
                        <span
                          className={`hidden md:block flex-1 h-px ${
                            isCompleted ? 'bg-[#1E4A3E]' : 'bg-[#1B2420]/15'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="space-y-1">
                      <p
                        className={`text-sm font-medium ${
                          isCurrent
                            ? 'text-[#1E4A3E]'
                            : isReached
                              ? 'text-[#1B2420]'
                              : 'text-[#1B2420]/45'
                        }`}
                      >
                        {stage.step}
                      </p>
                      <p className="text-xs text-[#1B2420]/65 leading-relaxed pr-2">
                        {stage.summary}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Order Items & Address */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#1B2420]/10">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-serif text-2xl text-[#1B2420]">Items in This Order</h2>
              <ul className="divide-y divide-[#1B2420]/10 border-t border-b border-[#1B2420]/10">
                {activeOrder.items.map((item) => (
                  <li key={`${item.productId}-${item.size}`} className="py-4 flex gap-4">
                    <div className="w-16 aspect-[3/4] bg-[#E8ECE6] shrink-0 overflow-hidden">
                      <DressImage
                        src={item.imageSrc}
                        alt={item.name}
                        toneFilter={item.toneFilter}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-base text-[#1B2420]">{item.name}</p>
                      <p className="text-xs text-[#1B2420]/60 mt-1">
                        {item.category} · {item.color} · Size {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-[#1B2420] tabular-nums shrink-0">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-serif text-2xl text-[#1B2420]">Delivery Details</h2>
              <div className="bg-[#E8ECE6]/60 border border-[#1B2420]/10 p-6 text-sm text-[#1B2420]/80 space-y-2">
                <p className="font-medium text-[#1B2420]">{activeOrder.address.fullName}</p>
                <p>
                  {activeOrder.address.addressLine1}
                  {activeOrder.address.addressLine2
                    ? `, ${activeOrder.address.addressLine2}`
                    : ''}
                </p>
                <p>
                  {activeOrder.address.city}, {activeOrder.address.state} —{' '}
                  {activeOrder.address.pinCode}
                </p>
                <p className="text-xs text-[#1B2420]/65 pt-2 border-t border-[#1B2420]/10">
                  Slot: {activeOrder.deliverySlot}
                </p>
                <p className="text-xs text-[#1B2420]/65">
                  Payment: {activeOrder.paymentMethod} · Estimated: {activeOrder.estimatedDelivery}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-12 py-16 text-center border border-[#1B2420]/10 bg-[#E8ECE6]/40 px-6">
          <h2 className="font-serif text-2xl text-[#1B2420]">No order selected</h2>
          <p className="text-sm text-[#1B2420]/65 mt-2">
            Place a demo order at checkout to generate a trackable order ID.
          </p>
          <Link
            to="/shop"
            className="inline-block mt-6 px-6 py-3 bg-[#1E4A3E] text-[#F5F7F4] text-sm font-medium hover:bg-[#15362D] transition-colors"
          >
            Shop Dresses
          </Link>
        </div>
      )}
    </div>
  );
}
