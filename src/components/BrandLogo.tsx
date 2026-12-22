interface BrandLogoProps {
  variant?: 'compact' | 'full' | 'light';
  className?: string;
}

/**
 * Vetor fiel ao logotipo oficial observado no Post 9 (p/DX2sSk6mvsm/)
 * e nos adesivos de embalagem do Post 10 (reel/DVB8WlWkcCV/):
 * "Alyne's" (script) / "SWEET HOME" (serifa espaçada) / "Homemade with love" + ♡
 */
export function BrandLogo({ variant = 'compact', className = '' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const primaryColor = isLight ? '#FBF7F2' : '#4A2B1F';
  const accentColor = isLight ? '#EFC5B4' : '#9D5D49';

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <svg
          width="38"
          height="38"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle
            cx="32"
            cy="32"
            r="29.5"
            fill={isLight ? 'rgba(251,247,242,0.08)' : '#FBF7F2'}
            stroke={accentColor}
            strokeWidth="1.2"
          />
          <text
            x="32"
            y="34"
            textAnchor="middle"
            style={{
              fontFamily: 'var(--font-script)',
              fontSize: '26px',
              fill: primaryColor,
            }}
          >
            A
          </text>
          <path
            d="M32 49C32 49 23.5 43.7 23.5 39.2C23.5 37 25.2 35.4 27.3 35.4C28.9 35.4 30.6 36.4 32 38.2C33.4 36.4 35.1 35.4 36.7 35.4C38.8 35.4 40.5 37 40.5 39.2C40.5 43.7 32 49 32 49Z"
            stroke={accentColor}
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="flex flex-col leading-none">
          <span
            style={{ fontFamily: 'var(--font-script)', color: primaryColor }}
            className="text-[1.52rem] sm:text-[1.68rem] leading-[0.98]"
          >
            Alyne&apos;s
          </span>
          <span
            style={{ fontFamily: 'var(--font-serif)', color: accentColor }}
            className="text-[0.58rem] tracking-[0.26em] uppercase font-medium pl-0.5 mt-0.5"
          >
            Sweet Home
          </span>
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
      <span
        style={{ fontFamily: 'var(--font-script)', color: primaryColor }}
        className="text-[2.95rem] sm:text-[3.3rem] leading-[0.98]"
      >
        Alyne&apos;s
      </span>
      <span
        style={{ fontFamily: 'var(--font-serif)', color: primaryColor }}
        className="text-[0.8rem] sm:text-[0.88rem] tracking-[0.34em] uppercase font-medium mt-1"
      >
        SWEET HOME
      </span>
      <span
        style={{ fontFamily: 'var(--font-script)', color: accentColor }}
        className="text-[1.15rem] leading-tight mt-1"
      >
        Homemade with love
      </span>
      <svg
        width="20"
        height="18"
        viewBox="0 0 24 22"
        fill="none"
        aria-hidden="true"
        className="mt-1"
      >
        <path
          d="M12 19.5C12 19.5 3.5 14 3.5 8.5C3.5 5.8 5.6 3.8 8.2 3.8C10 3.8 11.4 4.8 12 6.2C12.6 4.8 14 3.8 15.8 3.8C18.4 3.8 20.5 5.8 20.5 8.5C20.5 14 12 19.5 12 19.5Z"
          stroke={accentColor}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
