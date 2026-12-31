import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SIZE_GUIDE_ROWS } from '../data/storeContent';

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
    >
      <button
        type="button"
        aria-label="Close size guide"
        onClick={onClose}
        className="absolute inset-0 bg-[#222222]/45 cursor-pointer"
      />
      <div className="relative z-10 w-full max-w-lg bg-[#FAF7F2] border border-[#222222]/15 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#222222]/10">
          <div>
            <h2 id="size-guide-title" className="font-serif text-2xl text-[#222222]">
              Alora Size Guide
            </h2>
            <p className="text-xs text-[#222222]/65 mt-1">
              Body measurements in inches. Between sizes? We suggest sizing up for tailored silhouettes.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="p-1.5 text-[#222222]/60 hover:text-[#222222] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-sm text-left tabular-nums">
            <thead>
              <tr className="border-b border-[#222222]/15 text-xs text-[#222222]/65 font-medium">
                <th className="py-2.5 pr-4">Size</th>
                <th className="py-2.5 pr-4">Bust</th>
                <th className="py-2.5 pr-4">Waist</th>
                <th className="py-2.5 pr-4">Hip</th>
                <th className="py-2.5">UK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#222222]/8">
              {SIZE_GUIDE_ROWS.map((row) => (
                <tr key={row.size}>
                  <td className="py-3 pr-4 font-medium text-[#5B2A45]">{row.size}</td>
                  <td className="py-3 pr-4 text-[#222222]/85">{row.bust}</td>
                  <td className="py-3 pr-4 text-[#222222]/85">{row.waist}</td>
                  <td className="py-3 pr-4 text-[#222222]/85">{row.hip}</td>
                  <td className="py-3 text-[#222222]/75">{row.uk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 pt-4 border-t border-[#222222]/10 text-xs text-[#222222]/65 space-y-1.5">
          <p>Bust: Measure around the fullest part of your chest with a relaxed tape.</p>
          <p>Waist: Measure around the narrowest point of your natural waistline.</p>
          <p>Hip: Measure across the widest part of your seat standing naturally.</p>
        </div>
      </div>
    </div>
  );
}
