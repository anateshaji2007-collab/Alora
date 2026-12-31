import type { CouponDefinition, DressCategory, OrderStatusStep } from '../types';

export const CATEGORY_DETAILS: Array<{
  category: DressCategory;
  subtitle: string;
  countLabel: string;
}> = [
  { category: 'Casual', subtitle: 'Breathable linen & mulmul', countLabel: '4 styles' },
  { category: 'Party', subtitle: 'Satin drapes & evening silk', countLabel: '4 styles' },
  { category: 'Ethnic', subtitle: 'Chanderi, gota & zari craft', countLabel: '4 styles' },
  { category: 'Office', subtitle: 'Tailored crease-free midis', countLabel: '4 styles' },
  { category: 'Bridal', subtitle: 'Heirloom ivory & couture', countLabel: '4 styles' },
];

export const FREE_SHIPPING_THRESHOLD = 2999;
export const STANDARD_SHIPPING_FEE = 149;
export const COD_HANDLING_FEE = 0;

export const DELIVERY_SLOTS = [
  {
    id: 'morning',
    label: 'Morning Window',
    time: '9:00 AM – 12:30 PM',
    note: 'Ideal for home deliveries',
  },
  {
    id: 'afternoon',
    label: 'Afternoon Window',
    time: '1:00 PM – 5:00 PM',
    note: 'Standard courier slot',
  },
  {
    id: 'evening',
    label: 'Evening Window',
    time: '5:30 PM – 8:30 PM',
    note: 'After-work doorstep drop',
  },
];

export const ORDER_STEPS: Array<{
  step: OrderStatusStep;
  title: string;
  summary: string;
}> = [
  {
    step: 'Placed',
    title: 'Order Placed',
    summary: 'Your order is confirmed and assigned to our boutique studio.',
  },
  {
    step: 'Packed',
    title: 'Packed with Care',
    summary: 'Quality checked, steam-pressed, and folded in breathable tissue & muslin.',
  },
  {
    step: 'Shipped',
    title: 'Shipped from Atelier',
    summary: 'Handed over to our insured home-delivery partner with live tracking.',
  },
  {
    step: 'Out for Delivery',
    title: 'Out for Delivery',
    summary: 'Your dress is on the way in your selected doorstep delivery slot.',
  },
  {
    step: 'Delivered',
    title: 'Delivered',
    summary: 'Handed over safely at your doorstep. We hope you love wearing Alora.',
  },
];

export const AVAILABLE_COUPONS: CouponDefinition[] = [
  {
    code: 'ALORA10',
    description: '10% off orders above ₹2,999 (up to ₹1,500)',
    type: 'percent',
    value: 10,
    minOrder: 2999,
    maxDiscount: 1500,
  },
  {
    code: 'WELCOME500',
    description: 'Flat ₹500 off your order above ₹4,500',
    type: 'flat',
    value: 500,
    minOrder: 4500,
  },
  {
    code: 'BRIDAL15',
    description: '15% off orders above ₹12,000 (up to ₹3,500)',
    type: 'percent',
    value: 15,
    minOrder: 12000,
    maxDiscount: 3500,
  },
];

export const SIZE_GUIDE_ROWS = [
  { size: 'XS', bust: '32 in', waist: '25 in', hip: '35 in', uk: '6' },
  { size: 'S', bust: '34 in', waist: '27 in', hip: '37 in', uk: '8' },
  { size: 'M', bust: '36 in', waist: '29 in', hip: '39 in', uk: '10' },
  { size: 'L', bust: '38 in', waist: '31 in', hip: '41 in', uk: '12' },
  { size: 'XL', bust: '40 in', waist: '34 in', hip: '44 in', uk: '14' },
  { size: 'XXL', bust: '43 in', waist: '37 in', hip: '47 in', uk: '16' },
];

export const FAQ_ITEMS = [
  {
    category: 'Orders & Delivery',
    question: 'How long does home delivery take?',
    answer:
      'Metro PIN codes (Delhi NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad) arrive in 2–3 business days. Other serviceable PIN codes arrive within 4–7 business days.',
  },
  {
    category: 'Orders & Delivery',
    question: 'Is shipping free?',
    answer:
      'Yes, all orders of ₹2,999 and above qualify for complimentary home delivery. Orders below ₹2,999 carry a flat ₹149 shipping fee.',
  },
  {
    category: 'Orders & Delivery',
    question: 'Can I choose my delivery time slot?',
    answer:
      'At checkout you may select Morning (9 AM–12:30 PM), Afternoon (1 PM–5 PM), or Evening (5:30 PM–8:30 PM). Our courier confirms on the day of arrival.',
  },
  {
    category: 'Payments & Demo Store',
    question: 'Do you accept card or online payments?',
    answer:
      'No — this is a frontend demo boutique showcasing the Alora shopping experience. Checkout supports simulated Cash on Delivery only and never collects card, UPI, or banking details.',
  },
  {
    category: 'Sizing & Care',
    question: 'How do I choose the right dress size?',
    answer:
      'Each product page includes a full inch-based Size Guide covering XS through XXL. If you are between sizes, we recommend sizing up for structured fabrics and selecting your usual size for wrap or bias silhouettes.',
  },
  {
    category: 'Returns & Exchanges',
    question: 'What is your return and exchange window?',
    answer:
      'Unworn dresses with original tags attached can be exchanged for a different size or returned within 14 days of delivery. Bridal made-to-order pieces qualify for complimentary size alterations.',
  },
  {
    category: 'Bridal & Ethnic',
    question: 'How are heirloom and bridal dresses packaged?',
    answer:
      'Every bridal and ethnic piece is steam-pressed and delivered inside a breathable unbleached muslin garment bag with acid-free tissue paper.',
  },
];
