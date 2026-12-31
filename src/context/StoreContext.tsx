import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { PRODUCTS } from '../data/products';
import {
  AVAILABLE_COUPONS,
  COD_HANDLING_FEE,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../data/storeContent';
import type {
  CartItem,
  DressSize,
  OrderAddress,
  OrderRecord,
  Product,
} from '../types';
import { estimateDeliveryByPin, generateOrderId } from '../utils/format';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

interface CouponResult {
  ok: boolean;
  message: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  appliedCouponCode: string | null;
  isCartDrawerOpen: boolean;
  toastMessage: string | null;
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  codFee: number;
  grandTotal: number;
  addToCart: (productId: string, size: DressSize, quantity?: number, openDrawer?: boolean) => void;
  updateCartQuantity: (productId: string, size: DressSize, quantity: number) => void;
  removeFromCart: (productId: string, size: DressSize) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyCoupon: (code: string) => CouponResult;
  removeCoupon: () => void;
  placeOrder: (address: OrderAddress, deliverySlot: string) => OrderRecord;
  advanceOrderStatus: (orderId: string) => void;
  getProductById: (id: string) => Product | undefined;
  setCartDrawerOpen: (open: boolean) => void;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const SEED_SAMPLE_ORDER: OrderRecord = {
  id: 'ALR-204819',
  placedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  items: [
    {
      productId: 'alr-005',
      name: 'Veda Plum Satin Draped Midi',
      category: 'Party',
      color: 'Plum',
      size: 'M',
      quantity: 1,
      unitPrice: 5890,
      imageSrc: PRODUCTS[4].images[0].src,
    },
  ],
  address: {
    fullName: 'Ananya Sharma',
    phone: '9876543210',
    email: 'ananya@example.com',
    addressLine1: '14 Lotus Residency, Indiranagar',
    addressLine2: '12th Main Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560038',
  },
  deliverySlot: 'Evening Window (5:30 PM – 8:30 PM)',
  paymentMethod: 'Cash on Delivery',
  subtotal: 5890,
  discount: 589,
  couponCode: 'ALORA10',
  shippingFee: 0,
  codFee: 0,
  total: 5301,
  statusIndex: 2,
  estimatedDelivery: 'Arriving in 1–2 business days',
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = readStorage<CartItem[]>(STORAGE_KEYS.cart, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = readStorage<string[]>(STORAGE_KEYS.wishlist, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    const saved = readStorage<OrderRecord[] | null>(STORAGE_KEYS.orders, null);
    if (Array.isArray(saved)) {
      return saved;
    }
    return [SEED_SAMPLE_ORDER];
  });

  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(() => {
    return readStorage<string | null>(STORAGE_KEYS.coupon, null);
  });

  const [isCartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.wishlist, wishlist);
  }, [wishlist]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.coupon, appliedCouponCode);
  }, [appliedCouponCode]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const getProductById = useCallback((id: string) => {
    return PRODUCTS.find((p) => p.id === id);
  }, []);

  const addToCart = useCallback(
    (productId: string, size: DressSize, quantity = 1, openDrawer = true) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === productId && item.size === size,
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          const nextQty = Math.min(10, updated[existingIndex].quantity + quantity);
          updated[existingIndex] = { ...updated[existingIndex], quantity: nextQty };
          return updated;
        }
        return [...prev, { productId, size, quantity: Math.min(10, Math.max(1, quantity)) }];
      });

      showToast(`Added ${product.name} (${size}) to your bag`);
      if (openDrawer) {
        setCartDrawerOpen(true);
      }
    },
    [showToast],
  );

  const updateCartQuantity = useCallback(
    (productId: string, size: DressSize, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter((item) => !(item.productId === productId && item.size === size)),
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: Math.min(10, quantity) }
            : item,
        ),
      );
    },
    [],
  );

  const removeFromCart = useCallback(
    (productId: string, size: DressSize) => {
      setCart((prev) =>
        prev.filter((item) => !(item.productId === productId && item.size === size)),
      );
      showToast('Removed item from your bag');
    },
    [showToast],
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCouponCode(null);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(product ? `Removed ${product.name} from wishlist` : 'Removed from wishlist');
          return prev.filter((id) => id !== productId);
        }
        showToast(product ? `Saved ${product.name} to wishlist` : 'Saved to wishlist');
        return [...prev, productId];
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  const activeCoupon = useMemo(() => {
    if (!appliedCouponCode) return null;
    const found = AVAILABLE_COUPONS.find((c) => c.code === appliedCouponCode);
    if (!found || subtotal < found.minOrder) return null;
    return found;
  }, [appliedCouponCode, subtotal]);

  const discountAmount = useMemo(() => {
    if (!activeCoupon) return 0;
    if (activeCoupon.type === 'flat') {
      return Math.min(subtotal, activeCoupon.value);
    }
    const raw = Math.round((subtotal * activeCoupon.value) / 100);
    return activeCoupon.maxDiscount ? Math.min(raw, activeCoupon.maxDiscount) : raw;
  }, [activeCoupon, subtotal]);

  const shippingFee = useMemo(() => {
    if (cart.length === 0) return 0;
    return subtotal - discountAmount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [cart.length, subtotal, discountAmount]);

  const codFee = cart.length === 0 ? 0 : COD_HANDLING_FEE;

  const grandTotal = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + shippingFee + codFee);
  }, [subtotal, discountAmount, shippingFee, codFee]);

  const applyCoupon = useCallback(
    (rawCode: string): CouponResult => {
      const code = rawCode.trim().toUpperCase();
      if (!code) {
        return { ok: false, message: 'Please enter a coupon code.' };
      }
      const match = AVAILABLE_COUPONS.find((c) => c.code === code);
      if (!match) {
        return {
          ok: false,
          message: 'Coupon not recognized. Try ALORA10, WELCOME500, or BRIDAL15.',
        };
      }
      if (subtotal < match.minOrder) {
        return {
          ok: false,
          message: `Add ₹${(match.minOrder - subtotal).toLocaleString('en-IN')} more to unlock ${match.code}.`,
        };
      }
      setAppliedCouponCode(match.code);
      showToast(`Coupon ${match.code} applied`);
      return { ok: true, message: `${match.code} applied — ${match.description}.` };
    },
    [subtotal, showToast],
  );

  const removeCoupon = useCallback(() => {
    setAppliedCouponCode(null);
    showToast('Coupon removed');
  }, [showToast]);

  const placeOrder = useCallback(
    (address: OrderAddress, deliverySlot: string): OrderRecord => {
      const pinInfo = estimateDeliveryByPin(address.pinCode);
      const orderItems = cart
        .map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.productId);
          if (!product) return null;
          return {
            productId: product.id,
            name: product.name,
            category: product.category,
            color: product.color,
            size: item.size,
            quantity: item.quantity,
            unitPrice: product.price,
            imageSrc: product.images[0].src,
            toneFilter: product.toneFilter,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const newOrder: OrderRecord = {
        id: generateOrderId(),
        placedAt: new Date().toISOString(),
        items: orderItems,
        address,
        deliverySlot,
        paymentMethod: 'Cash on Delivery',
        subtotal,
        discount: discountAmount,
        couponCode: activeCoupon ? activeCoupon.code : null,
        shippingFee,
        codFee,
        total: grandTotal,
        statusIndex: 0,
        estimatedDelivery: pinInfo ? pinInfo.windowLabel : '4–6 business days',
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setAppliedCouponCode(null);
      return newOrder;
    },
    [cart, subtotal, discountAmount, activeCoupon, shippingFee, codFee, grandTotal],
  );

  const advanceOrderStatus = useCallback(
    (orderId: string) => {
      setOrders((prev) =>
        prev.map((order) => {
          if (order.id !== orderId) return order;
          const nextIndex = Math.min(4, order.statusIndex + 1);
          return { ...order, statusIndex: nextIndex };
        }),
      );
      showToast('Updated simulated delivery status');
    },
    [showToast],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      orders,
      appliedCouponCode: activeCoupon ? activeCoupon.code : null,
      isCartDrawerOpen,
      toastMessage,
      cartCount,
      subtotal,
      discountAmount,
      shippingFee,
      codFee,
      grandTotal,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      applyCoupon,
      removeCoupon,
      placeOrder,
      advanceOrderStatus,
      getProductById,
      setCartDrawerOpen,
      showToast,
    }),
    [
      cart,
      wishlist,
      orders,
      activeCoupon,
      isCartDrawerOpen,
      toastMessage,
      cartCount,
      subtotal,
      discountAmount,
      shippingFee,
      codFee,
      grandTotal,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      applyCoupon,
      removeCoupon,
      placeOrder,
      advanceOrderStatus,
      getProductById,
      showToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
