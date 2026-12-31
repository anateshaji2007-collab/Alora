export type DressCategory = 'Casual' | 'Party' | 'Ethnic' | 'Office' | 'Bridal';

export type DressSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Made to Order';

export interface ProductGallerySlide {
  src: string;
  alt: string;
  viewLabel: 'Full Silhouette' | 'Detail Close-Up' | 'Editorial Drape';
  objectPosition?: string;
  scale?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: DressCategory;
  price: number;
  compareAtPrice?: number;
  color: string;
  colorHex: string;
  sizes: DressSize[];
  fabric: string;
  fit: string;
  length: string;
  care: string;
  stockStatus: StockStatus;
  stockCount: number;
  isNewArrival: boolean;
  isBestseller: boolean;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  details: string[];
  images: ProductGallerySlide[];
  toneFilter?: string;
}

export interface CartItem {
  productId: string;
  size: DressSize;
  quantity: number;
}

export type OrderStatusStep =
  | 'Placed'
  | 'Packed'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered';

export interface OrderAddress {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface OrderRecord {
  id: string;
  placedAt: string;
  items: Array<{
    productId: string;
    name: string;
    category: DressCategory;
    color: string;
    size: DressSize;
    quantity: number;
    unitPrice: number;
    imageSrc: string;
    toneFilter?: string;
  }>;
  address: OrderAddress;
  deliverySlot: string;
  paymentMethod: 'Cash on Delivery';
  subtotal: number;
  discount: number;
  couponCode: string | null;
  shippingFee: number;
  codFee: number;
  total: number;
  statusIndex: number; // 0 = Placed, 1 = Packed, 2 = Shipped, 3 = Out for Delivery, 4 = Delivered
  estimatedDelivery: string;
}

export interface CouponDefinition {
  code: string;
  description: string;
  type: 'percent' | 'flat';
  value: number;
  minOrder: number;
  maxDiscount?: number;
}
