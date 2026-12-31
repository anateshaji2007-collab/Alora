import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-[#1B2420] text-[#F5F7F4] text-sm flex items-center gap-2.5 max-w-[92vw]"
    >
      <Check className="w-4 h-4 text-[#A88255] shrink-0" aria-hidden="true" />
      <span className="truncate">{toastMessage}</span>
    </div>
  );
}
