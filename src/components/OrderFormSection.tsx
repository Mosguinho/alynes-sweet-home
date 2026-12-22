import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Plus, Trash2 } from 'lucide-react';
import { Locale, OrderFormState, SelectedSweet, SweetItem } from '../types';
import { BRAND_INFO, SWEETS_CATALOG } from '../data/catalog';
import { UI_COPY, buildWhatsAppOrderMessage, buildWhatsAppUrl } from '../data/i18n';

interface OrderFormSectionProps {
  locale: Locale;
  form: OrderFormState;
  onChangeForm: (next: OrderFormState) => void;
  selectedSweets: SelectedSweet[];
  onRemoveSweet: (id: string) => void;
  onAddQuickSweet: (sweet: SweetItem) => void;
  onUpdateSweetFlavor: (id: string, flavor: string) => void;
}

export function OrderFormSection({
  locale,
  form,
  onChangeForm,
  selectedSweets,
  onRemoveSweet,
  onAddQuickSweet,
  onUpdateSweetFlavor,
}: OrderFormSectionProps) {
  const [nameError, setNameError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [quickAddId, setQuickAddId] = useState('');
  const copy = UI_COPY[locale];

  const message = buildWhatsAppOrderMessage(locale, form, selectedSweets);
  const whatsappUrl = buildWhatsAppUrl(message);

  const availableToAdd = SWEETS_CATALOG.filter(
    (item) => !selectedSweets.some((s) => s.id === item.id)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setNameError(true);
      const input = document.getElementById('order-name-input');
      input?.focus();
      return;
    }
    setNameError(false);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored cleanly
    }
  };

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-[#F7ECEE] py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10"
    >
      {/* Decorative curved edge watermarks inspired by Célia Cakes */}
      <svg
        viewBox="0 0 420 420"
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute -left-56 top-1/2 -translate-y-1/2 h-[480px] w-[480px] opacity-[0.11]"
      >
        <defs>
          <path id="wmLeft" d="M210,210 m-170,0 a170,170 0 1,1 340,0 a170,170 0 1,1 -340,0" />
        </defs>
        <text
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '30px',
            letterSpacing: '0.18em',
            fill: '#3B231B',
          }}
        >
          <textPath href="#wmLeft">
            ENTRE EM CONTATO • ALYNE&apos;S SWEET HOME • ABINGTON •
          </textPath>
        </text>
      </svg>

      <svg
        viewBox="0 0 420 420"
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute -right-56 top-1/2 -translate-y-1/2 h-[480px] w-[480px] opacity-[0.11]"
      >
        <defs>
          <path id="wmRight" d="M210,210 m-170,0 a170,170 0 1,1 340,0 a170,170 0 1,1 -340,0" />
        </defs>
        <text
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '30px',
            letterSpacing: '0.18em',
            fill: '#3B231B',
          }}
        >
          <textPath href="#wmRight">
            GET IN TOUCH • HOMEMADE WITH LOVE • SWEET MOMENTS •
          </textPath>
        </text>
      </svg>

      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Heading */}
        <div className="text-center">
          <p className="text-[0.74rem] font-medium uppercase tracking-[0.26em] text-[#9E2335]">
            {copy.order.eyebrow}
          </p>
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="mt-2.5 text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.06] tracking-[0.06em] text-[#3B231B]"
          >
            <span>{copy.order.titleStart} </span>
            <span className="relative inline-block">
              {copy.order.titleEnd}
              <svg
                viewBox="0 0 180 16"
                fill="none"
                aria-hidden="true"
                className="absolute -bottom-2 left-0 w-full h-3.5"
              >
                <path
                  d="M4 12C48 2 134 3 176 11"
                  stroke="#9E2335"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
          <p className="mt-5 text-[0.94rem] leading-relaxed text-[#6C4A3D]">
            {copy.order.subtitle}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 rounded-[32px] bg-[#FBF7F2]/92 border border-[#3B231B]/10 p-6 sm:p-8 shadow-[0_24px_60px_-34px_rgba(59,35,27,0.4)] space-y-5"
        >
          {/* Editable Selected Sweets Block */}
          <div className="rounded-2xl bg-[#F5ECDD]/70 border border-[#3B231B]/10 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-[#3B231B]">
                {copy.order.selectedTitle} ({selectedSweets.length})
              </p>
              {availableToAdd.length > 0 && (
                <div className="flex items-center gap-1.5">
                  <label htmlFor="quick-add-sweet" className="sr-only">
                    {copy.order.addQuickLabel}
                  </label>
                  <select
                    id="quick-add-sweet"
                    value={quickAddId}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!val) return;
                      const found = SWEETS_CATALOG.find((s) => s.id === val);
                      if (found) onAddQuickSweet(found);
                      setQuickAddId('');
                    }}
                    className="h-9 max-w-[180px] rounded-full border border-[#3B231B]/20 bg-[#FBF7F2] px-3 text-xs text-[#3B231B]"
                  >
                    <option value="">+ {copy.order.addQuickLabel}</option>
                    {availableToAdd.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name[locale]}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {selectedSweets.length === 0 ? (
              <p className="text-[0.84rem] text-[#6C4A3D] leading-relaxed">
                {copy.order.selectedEmpty}
              </p>
            ) : (
              <ul className="space-y-2.5">
                {selectedSweets.map((sel) => {
                  const sweet = SWEETS_CATALOG.find((s) => s.id === sel.id);
                  if (!sweet) return null;
                  const flavorList = sweet.flavors[locale];
                  return (
                    <li
                      key={sel.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl bg-[#FBF7F2] border border-[#3B231B]/10 p-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={sweet.image}
                          alt={sweet.imageAlt[locale]}
                          width={44}
                          height={44}
                          className="h-11 w-11 shrink-0 rounded-full object-cover"
                        />
                        <div className="min-w-0">
                          <p className="text-[0.88rem] font-medium text-[#3B231B] truncate">
                            {sweet.name[locale]}
                          </p>
                          <a
                            href={sweet.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[0.7rem] text-[#9E2335] hover:underline"
                          >
                            <span>Post original</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {flavorList.length > 1 && (
                          <select
                            aria-label={`${sweet.name[locale]} — ${copy.modals.selectFlavor}`}
                            value={sel.flavor || flavorList[0]}
                            onChange={(e) => onUpdateSweetFlavor(sel.id, e.target.value)}
                            className="h-9 min-w-[190px] max-w-full rounded-full border border-[#3B231B]/20 bg-[#FBF7F2] px-3.5 text-xs text-[#3B231B]"
                          >
                            {flavorList.map((fl) => (
                              <option key={fl} value={fl}>
                                {fl}
                              </option>
                            ))}
                          </select>
                        )}
                        <button
                          type="button"
                          onClick={() => onRemoveSweet(sel.id)}
                          aria-label={`${copy.order.removeItem}: ${sweet.name[locale]}`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#3B231B]/18 text-[#6C4A3D] hover:border-[#9E2335] hover:text-[#9E2335] transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Name */}
          <div>
            <label
              htmlFor="order-name-input"
              className="block text-[0.76rem] font-medium uppercase tracking-[0.16em] text-[#3B231B] mb-1.5"
            >
              {copy.order.nameLabel}
            </label>
            <input
              id="order-name-input"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => {
                onChangeForm({ ...form, name: e.target.value });
                if (nameError && e.target.value.trim()) setNameError(false);
              }}
              aria-invalid={nameError}
              aria-describedby={nameError ? 'order-name-error' : undefined}
              placeholder={copy.order.namePlaceholder}
              className={`h-12 w-full rounded-xl border bg-white px-4 text-[0.95rem] text-[#3B231B] placeholder:text-[#6C4A3D]/55 focus:outline-none focus:ring-2 focus:ring-[#9E2335]/40 ${
                nameError ? 'border-[#9E2335]' : 'border-[#3B231B]/18'
              }`}
            />
            {nameError && (
              <p id="order-name-error" role="alert" className="mt-1.5 text-[0.8rem] font-medium text-[#9E2335]">
                {copy.order.nameError}
              </p>
            )}
          </div>

          {/* Order Type */}
          <div>
            <label
              htmlFor="order-occasion-select"
              className="block text-[0.76rem] font-medium uppercase tracking-[0.16em] text-[#3B231B] mb-1.5"
            >
              {copy.order.occasionLabel}
            </label>
            <select
              id="order-occasion-select"
              value={form.occasion}
              onChange={(e) => onChangeForm({ ...form, occasion: e.target.value })}
              className="h-12 w-full rounded-xl border border-[#3B231B]/18 bg-white px-4 text-[0.95rem] text-[#3B231B] focus:outline-none focus:ring-2 focus:ring-[#9E2335]/40"
            >
              <option value="">{copy.order.occasionPlaceholder}</option>
              {copy.order.occasionOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Date & Quantity Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="order-date-input"
                className="block text-[0.76rem] font-medium uppercase tracking-[0.16em] text-[#3B231B] mb-1.5"
              >
                {copy.order.dateLabel}
              </label>
              <input
                id="order-date-input"
                type="date"
                value={form.eventDate}
                onChange={(e) => onChangeForm({ ...form, eventDate: e.target.value })}
                className="h-12 w-full rounded-xl border border-[#3B231B]/18 bg-white px-4 text-[0.95rem] text-[#3B231B] focus:outline-none focus:ring-2 focus:ring-[#9E2335]/40"
              />
            </div>
            <div>
              <label
                htmlFor="order-qty-input"
                className="block text-[0.76rem] font-medium uppercase tracking-[0.16em] text-[#3B231B] mb-1.5"
              >
                {copy.order.quantityLabel}
              </label>
              <input
                id="order-qty-input"
                type="text"
                value={form.quantity}
                onChange={(e) => onChangeForm({ ...form, quantity: e.target.value })}
                placeholder={copy.order.quantityPlaceholder}
                className="h-12 w-full rounded-xl border border-[#3B231B]/18 bg-white px-4 text-[0.95rem] text-[#3B231B] placeholder:text-[#6C4A3D]/55 focus:outline-none focus:ring-2 focus:ring-[#9E2335]/40"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor="order-notes-input"
              className="block text-[0.76rem] font-medium uppercase tracking-[0.16em] text-[#3B231B] mb-1.5"
            >
              {copy.order.notesLabel}
            </label>
            <textarea
              id="order-notes-input"
              rows={3}
              value={form.notes}
              onChange={(e) => onChangeForm({ ...form, notes: e.target.value })}
              placeholder={copy.order.notesPlaceholder}
              className="w-full rounded-xl border border-[#3B231B]/18 bg-white p-4 text-[0.95rem] text-[#3B231B] placeholder:text-[#6C4A3D]/55 focus:outline-none focus:ring-2 focus:ring-[#9E2335]/40 resize-y"
            />
          </div>

          {/* Live WhatsApp Message Preview */}
          <details className="rounded-2xl border border-[#3B231B]/12 bg-white/75 p-3.5 text-left">
            <summary className="cursor-pointer text-[0.74rem] font-medium uppercase tracking-[0.16em] text-[#6C4A3D] flex items-center justify-between">
              <span>{copy.order.previewLabel}</span>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </summary>
            <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-[0.82rem] leading-relaxed text-[#3B231B]">
              {message}
            </pre>
          </details>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#3B2219] px-6 text-[0.78rem] font-medium uppercase tracking-[0.2em] text-[#FBF7F2] hover:bg-[#5B3426] shadow-[0_14px_28px_-14px_rgba(59,35,27,0.65)] transition-colors cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{copy.order.submitBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#3B231B]/25 bg-white px-5 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-[#3B231B] hover:border-[#9E590D] hover:text-[#9E590D] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#44651E]" aria-hidden="true" />
                  <span>{copy.order.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.order.copyBtn}</span>
                </>
              )}
            </button>
          </div>

          <p className="text-center text-[0.78rem] leading-relaxed text-[#6C4A3D]">
            {copy.order.confirmNote}
          </p>

          {/* Direct WhatsApp URL fallback reference for accessibility */}
          <p className="text-center text-[0.74rem] text-[#6C4A3D]">
            WhatsApp:{' '}
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#3B231B] underline underline-offset-4 hover:text-[#9E2335]"
            >
              {BRAND_INFO.whatsappDisplay}
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}
