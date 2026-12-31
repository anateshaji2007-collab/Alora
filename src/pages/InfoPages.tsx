import { useState, type FormEvent } from 'react';
import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import DressImage from '../components/DressImage';
import { useStore } from '../context/StoreContext';
import { HERO_IMAGE } from '../data/products';
import { FAQ_ITEMS } from '../data/storeContent';

export function AboutPage() {
  return (
    <div className="page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      <div className="max-w-2xl">
        <p className="text-xs tracking-[0.14em] uppercase text-[#B8975A] font-medium">
          Our Story
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#222222] leading-tight">
          Calm silhouettes shaped for everyday grace.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#222222]/80">
          Founded with a quiet appreciation for breathable natural textiles and enduring craft,
          Alora brings boutique dressing home — without crowded racks, rushed trends, or noisy
          checkout flows.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-7 aspect-[16/10] bg-[#F2ECE1] overflow-hidden">
          <DressImage
            src={HERO_IMAGE}
            alt="Alora atelier courtyard"
            objectPosition="68% 32%"
            className="w-full h-full"
          />
        </div>
        <div className="lg:col-span-5 flex flex-col justify-center space-y-5 text-sm leading-relaxed text-[#222222]/80">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#222222]">
            Designed slowly, delivered thoughtfully.
          </h2>
          <p>
            Every Alora dress begins with fabric first: European handloom linen for warm
            afternoons, luminous mulberry satin for evenings, handwoven Chanderi silk for festive
            gatherings, and pure raw silk for heirloom bridal moments.
          </p>
          <p>
            Each garment is steam-pressed, inspected across three quality checkpoints, and folded in
            breathable cotton tissue or unbleached muslin before arriving at your doorstep across
            India.
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="inline-block px-6 py-3 bg-[#5B2A45] text-[#FAF7F2] text-sm font-medium hover:bg-[#451F34] transition-colors"
            >
              Explore the Collection
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-[#222222]/10">
        <div className="space-y-2">
          <h3 className="font-serif text-xl text-[#222222]">Natural Fabrics</h3>
          <p className="text-sm text-[#222222]/75 leading-relaxed">
            Prioritising breathable linens, organic mulmul, Chanderi weaves, and lined silks meant to
            feel gentle against skin in every season.
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="font-serif text-xl text-[#222222]">Inclusive Tailoring</h3>
          <p className="text-sm text-[#222222]/75 leading-relaxed">
            Thoughtfully graded from XS to XXL with adjustable wraps, discreet pockets, and
            ease-of-movement seams.
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="font-serif text-xl text-[#222222]">Doorstep Care</h3>
          <p className="text-sm text-[#222222]/75 leading-relaxed">
            Choose convenient delivery slots, enjoy zero-hassle size exchanges within 14 days, and
            track every step from packing to arrival.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order & Delivery');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 5) {
      showToast('Please complete your name, email, and message.');
      return;
    }
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    showToast('Message received (demo mode)');
  };

  return (
    <div className="page-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="pb-8 border-b border-[#222222]/10 max-w-2xl">
        <p className="text-xs tracking-[0.14em] uppercase text-[#B8975A] font-medium">
          Boutique Concierge
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#222222]">Contact Us</h1>
        <p className="mt-3 text-sm text-[#222222]/75 leading-relaxed">
          Have a sizing question, bridal styling request, or delivery query? Our team typically
          replies within one business day.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6 text-sm text-[#222222]/80">
          <div className="flex items-start gap-3.5">
            <Mail className="w-4 h-4 text-[#5B2A45] mt-1 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#222222]">Email</p>
              <p className="mt-0.5">care@aloraboutique.example</p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Phone className="w-4 h-4 text-[#5B2A45] mt-1 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#222222]">Phone &amp; Styling Line</p>
              <p className="mt-0.5 tabular-nums">+91 80 4000 1234 · Mon–Sat, 10 AM – 7 PM IST</p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <MapPin className="w-4 h-4 text-[#5B2A45] mt-1 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#222222]">Studio &amp; Dispatch Atelier</p>
              <p className="mt-0.5 leading-relaxed">
                42 Courtyard Lane, Indiranagar
                <br />
                Bengaluru, Karnataka 560038
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#F2ECE1]/60 border border-[#222222]/10 p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <h2 className="font-serif text-2xl text-[#222222]">Thank you for writing to Alora</h2>
              <p className="text-sm text-[#222222]/75 max-w-md mx-auto">
                Your demo enquiry has been recorded. For live demos, no email is actually sent.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 px-5 py-2.5 border border-[#5B2A45] text-[#5B2A45] text-xs font-medium hover:bg-[#5B2A45] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl text-[#222222] mb-2">Write to Us</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                    Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#222222]/20 px-3.5 py-2.5 text-sm focus:border-[#5B2A45] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                    Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#222222]/20 px-3.5 py-2.5 text-sm focus:border-[#5B2A45] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-topic" className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                  Topic
                </label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#222222]/20 px-3.5 py-2.5 text-sm focus:border-[#5B2A45] focus:outline-none"
                >
                  <option>Order &amp; Delivery</option>
                  <option>Size &amp; Fit Advice</option>
                  <option>Returns &amp; Exchange</option>
                  <option>Bridal Appointments</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#222222]/20 px-3.5 py-2.5 text-sm focus:border-[#5B2A45] focus:outline-none resize-y"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-[#5B2A45] text-[#FAF7F2] hover:bg-[#451F34] text-sm font-medium transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="page-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="pb-8 border-b border-[#222222]/10">
        <p className="text-xs tracking-[0.14em] uppercase text-[#B8975A] font-medium">
          Help Centre
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#222222]">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="mt-6 divide-y divide-[#222222]/12 border-b border-[#222222]/12">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full py-5 flex items-start justify-between gap-4 text-left cursor-pointer"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[0.1em] text-[#B8975A] block mb-1">
                    {item.category}
                  </span>
                  <span className="font-serif text-xl text-[#222222]">{item.question}</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#5B2A45] shrink-0 mt-3 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="pb-6 pr-8 text-sm leading-relaxed text-[#222222]/80">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 text-sm text-[#222222]/75">
        Still have a question?{' '}
        <Link to="/contact" className="text-[#5B2A45] underline underline-offset-4">
          Contact our boutique concierge
        </Link>
        .
      </div>
    </div>
  );
}

export function ReturnsPage() {
  return (
    <div className="page-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="pb-8 border-b border-[#222222]/10">
        <p className="text-xs tracking-[0.14em] uppercase text-[#B8975A] font-medium">
          Customer Care
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#222222]">
          Returns &amp; Exchange
        </h1>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-[#222222]/80">
        <section className="space-y-2.5">
          <h2 className="font-serif text-2xl text-[#222222]">14-Day Doorstep Exchange &amp; Return</h2>
          <p>
            If a silhouette or fit isn&apos;t quite right, you may request a size exchange or return
            within 14 days of delivery. Our courier collects the garment from your home at no extra
            charge.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-2xl text-[#222222]">Condition Checklist</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Dresses must be unworn, unwashed, and free of perfume or makeup marks.</li>
            <li>All original Alora hang tags, belts, and dupattas must remain intact.</li>
            <li>Bridal and ethnic sets should be returned inside their muslin garment cover.</li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-2xl text-[#222222]">Made-to-Order Bridal Pieces</h2>
          <p>
            Bridal made-to-order couture gowns are crafted specifically to your size note and qualify
            for complimentary minor alterations rather than cash refunds.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-2xl text-[#222222]">Refund Timeline (Demo Store Note)</h2>
          <p>
            For live COD orders, refunds are completed via bank transfer within 5 business days of
            quality inspection. This site is a demo storefront and processes no financial
            transactions.
          </p>
        </section>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="page-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="pb-8 border-b border-[#222222]/10">
        <p className="text-xs tracking-[0.14em] uppercase text-[#B8975A] font-medium">
          Legal &amp; Trust
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#222222]">Privacy Policy</h1>
        <p className="mt-2 text-xs text-[#222222]/55">Effective for the Alora demo storefront</p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-[#222222]/80">
        <section className="space-y-2.5">
          <h2 className="font-serif text-2xl text-[#222222]">Browser-Only Storage</h2>
          <p>
            Alora is a frontend-only demonstration application with no backend server, external
            database, or analytics tracking. Your shopping bag, wishlist, applied coupons, and
            simulated orders are stored strictly inside your own browser&apos;s{' '}
            <code className="text-xs bg-[#F2ECE1] px-1.5 py-0.5">localStorage</code>.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-2xl text-[#222222]">No Payment Data Collected</h2>
          <p>
            We never ask for or store credit card numbers, debit card numbers, CVVs, UPI PINs, or
            banking credentials. Checkout supports simulated Cash on Delivery exclusively.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="font-serif text-2xl text-[#222222]">Clearing Your Data</h2>
          <p>
            You may clear your saved bag, wishlist, and simulated order history at any time by
            clearing site storage in your browser settings.
          </p>
        </section>
      </div>
    </div>
  );
}
