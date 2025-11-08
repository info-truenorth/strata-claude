export default function Logo({ variant = 'header' }) {
  if (variant === 'monogram') {
    // Small monogram version for favicon/profile icons - Clean layered S
    return (
      <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
        <svg
          viewBox="0 0 100 100"
          className="w-10 h-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="sGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0D7377" />
              <stop offset="100%" stopColor="#14BDBF" />
            </linearGradient>
          </defs>

          {/* Back layer - shadow effect */}
          <g transform="translate(2, 2)" opacity="0.3">
            <path
              d="M 30 25 C 30 18 22 15 18 15 C 12 15 10 20 10 25 C 10 32 16 38 25 40 C 35 42 38 47 38 52 C 38 57 34 62 26 62 C 22 62 20 60 20 58"
              stroke="#0D7377"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Middle layer - depth */}
          <g opacity="0.6">
            <path
              d="M 32 23 C 32 16 24 13 20 13 C 14 13 12 18 12 23 C 12 30 18 36 27 38 C 37 40 40 45 40 50 C 40 55 36 60 28 60 C 24 60 22 58 22 56"
              stroke="#0D7377"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Front layer - main S with gradient */}
          <path
            d="M 34 21 C 34 14 26 11 22 11 C 16 11 14 16 14 21 C 14 28 20 34 29 36 C 39 38 42 43 42 48 C 42 53 38 58 30 58 C 26 58 24 56 24 54"
            stroke="url(#sGrad1)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  // Full wordmark version for header
  return (
    <div className="flex items-center gap-3">
      {/* Layered S Monogram */}
      <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
        <svg
          viewBox="0 0 100 100"
          className="w-10 h-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="sGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0D7377" />
              <stop offset="100%" stopColor="#14BDBF" />
            </linearGradient>
          </defs>

          {/* Back layer - shadow effect */}
          <g transform="translate(2, 2)" opacity="0.3">
            <path
              d="M 30 25 C 30 18 22 15 18 15 C 12 15 10 20 10 25 C 10 32 16 38 25 40 C 35 42 38 47 38 52 C 38 57 34 62 26 62 C 22 62 20 60 20 58"
              stroke="#0D7377"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Middle layer - depth */}
          <g opacity="0.6">
            <path
              d="M 32 23 C 32 16 24 13 20 13 C 14 13 12 18 12 23 C 12 30 18 36 27 38 C 37 40 40 45 40 50 C 40 55 36 60 28 60 C 24 60 22 58 22 56"
              stroke="#0D7377"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Front layer - main S with gradient */}
          <path
            d="M 34 21 C 34 14 26 11 22 11 C 16 11 14 16 14 21 C 14 28 20 34 29 36 C 39 38 42 43 42 48 C 42 53 38 58 30 58 C 26 58 24 56 24 54"
            stroke="url(#sGrad2)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Wordmark text */}
      <div className="flex flex-col -space-y-1">
        <span className="text-xl font-bold text-gray-900 leading-tight">
          Strata Digital
        </span>
        <span className="text-xs text-gray-500 font-medium tracking-wide">
          Rural Web Services
        </span>
      </div>
    </div>
  );
}
