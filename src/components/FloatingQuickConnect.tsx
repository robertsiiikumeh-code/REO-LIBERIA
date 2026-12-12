import { useState } from 'react';
import { Facebook, MessageCircle, Phone, X } from 'lucide-react';

export default function FloatingQuickConnect() {
  const [open, setOpen] = useState(false);

  const whatsappUrl =
    'https://wa.me/231880347240?text=' +
    encodeURIComponent(
      'Hello REO-LIBERIA! I am visiting your website and would like to learn more about your programs.'
    );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="w-64 overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white p-3 shadow-2xl">
          <div className="mb-2 flex items-center justify-between border-b border-[#E5DDD0] pb-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#155E4B]">
              Quick Connect
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick connect menu"
              className="rounded-md p-1 text-[#0D2B24]/60 hover:bg-[#F2EDE4]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-1.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href="https://www.facebook.com/search/top?q=Revealers%20Educating%20Organization"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl bg-[#1877F2] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1565d8]"
            >
              <Facebook className="h-4 w-4 shrink-0" />
              <span>REO-LIBERIA on Facebook</span>
            </a>

            <a
              href="tel:0880347240"
              className="flex items-center gap-3 rounded-xl border border-[#E5DDD0] bg-[#FBF9F5] px-3.5 py-2.5 text-xs font-semibold text-[#0D2B24] transition hover:bg-[#F2EDE4]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#C86D2D]" />
              <span>Call 0880347240</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Quick connect via WhatsApp or Facebook"
        className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-xs font-semibold text-white shadow-xl ring-4 ring-emerald-600/20 transition hover:bg-emerald-700 sm:text-sm"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </button>
    </div>
  );
}
