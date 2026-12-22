import { ExternalLink, Instagram, MessageSquareQuote } from 'lucide-react';
import { Locale } from '../types';
import { INSTAGRAM_HIGHLIGHTS, VERIFIED_COMMENTS } from '../data/catalog';
import { UI_COPY } from '../data/i18n';

interface SocialProofSectionProps {
  locale: Locale;
}

export function SocialProofSection({ locale }: SocialProofSectionProps) {
  const copy = UI_COPY[locale];
  const feedbacksHighlight = INSTAGRAM_HIGHLIGHTS.find((h) => h.id === 'hl-feedbacks');

  return (
    <section
      id="provas"
      className="bg-[#F5ECDD]/65 border-y border-[#3B231B]/8 py-20 sm:py-24 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[0.74rem] font-medium uppercase tracking-[0.26em] text-[#9E590D]">
            {copy.proof.eyebrow}
          </p>
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="mt-2.5 text-[clamp(2.1rem,4.6vw,3.2rem)] leading-[1.08] tracking-[0.06em] text-[#3B231B]"
          >
            <span>{copy.proof.titleStart} </span>
            <span className="text-[#9E2335]">{copy.proof.titleEnd}</span>
          </h2>
          <p className="mt-4 text-[0.94rem] leading-relaxed text-[#6C4A3D]">
            {copy.proof.subtitle}
          </p>
        </div>

        {/* Verified Factual Stats */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {copy.proof.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-[#FBF7F2] border border-[#3B231B]/10 px-5 py-4 text-center"
            >
              <p
                style={{ fontFamily: 'var(--font-display)' }}
                className="text-[1.9rem] leading-none text-[#9E590D]"
              >
                {stat.value}
              </p>
              <p className="mt-1.5 text-[0.76rem] uppercase tracking-[0.16em] text-[#6C4A3D]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Verifiable Comments + Official Feedbacks Highlight Card */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {VERIFIED_COMMENTS.map((comment) => (
            <article
              key={comment.id}
              className="flex flex-col rounded-3xl bg-[#FBF7F2] border border-[#3B231B]/10 p-6 shadow-[0_14px_34px_-24px_rgba(59,35,27,0.35)]"
            >
              <div className="flex items-center justify-between text-[#9E590D]">
                <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
                <span className="text-[0.7rem] uppercase tracking-[0.14em] text-[#6C4A3D]">
                  {comment.dateLabel[locale]}
                </span>
              </div>

              <blockquote
                style={{ fontFamily: 'var(--font-serif)' }}
                className="mt-4 flex-1 text-[1.3rem] italic leading-snug text-[#3B231B]"
              >
                “{comment.text}”
              </blockquote>

              <div className="mt-5 pt-4 border-t border-[#3B231B]/10 flex flex-col gap-1.5">
                <p className="text-[0.84rem] font-semibold text-[#3B231B]">{comment.handle}</p>
                <a
                  href={comment.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#9E2335] hover:underline"
                >
                  <span>{copy.proof.viewCommentPost}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}

          {/* Official Instagram Feedbacks Highlight CTA */}
          <article className="flex flex-col justify-between rounded-3xl bg-[#3B2219] text-[#FBF7F2] p-6 shadow-[0_20px_44px_-24px_rgba(59,35,27,0.65)]">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D9932B]/20 text-[#F3CF8D]">
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3
                style={{ fontFamily: 'var(--font-serif)' }}
                className="mt-4 text-[1.55rem] font-medium leading-tight"
              >
                {copy.proof.feedbackCardTitle}
              </h3>
              <p className="mt-2.5 text-[0.88rem] leading-relaxed text-[#FBF7F2]/85">
                {copy.proof.feedbackCardDesc}
              </p>
            </div>

            {feedbacksHighlight && (
              <a
                href={feedbacksHighlight.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#FBF7F2] px-5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#3B2219] hover:bg-[#F3CF8D] transition-colors"
              >
                <span>{copy.proof.openHighlights}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
