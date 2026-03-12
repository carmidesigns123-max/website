function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-start gap-0.5 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12 flex-shrink-0">
          <div className="w-full h-full bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900 rounded-xl flex items-center justify-center shadow-lg overflow-hidden border border-amber-500/50">
            <svg
              className="w-8 h-8 drop-shadow-lg"
              viewBox="0 0 140 140"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 112 35 A 50 50 0 1 0 112 105"
                stroke="url(#goldGrad)"
                strokeWidth="14"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M 104 45 A 38 38 0 1 0 104 95"
                stroke="url(#goldGradInner)"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                opacity="0.6"
              />
              <circle cx="70" cy="14" r="2.5" fill="#fef3c7" opacity="0.9" />
              <circle cx="70" cy="126" r="2.5" fill="#fef3c7" opacity="0.9" />
              <circle cx="18" cy="70" r="2" fill="#fcd34d" opacity="0.7" />
              <defs>
                <linearGradient
                  id="goldGrad"
                  x1="20"
                  y1="20"
                  x2="120"
                  y2="120"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#fef3c7" />
                  <stop offset="35%" stopColor="#fcd34d" />
                  <stop offset="70%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
                <linearGradient
                  id="goldGradInner"
                  x1="20"
                  y1="20"
                  x2="120"
                  y2="120"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
        <div>
          <span className="text-2xl font-bold bg-gradient-to-r from-amber-800 to-stone-800 bg-clip-text text-transparent block leading-tight">
            Carmi Designs
          </span>
          <span className="text-xs font-semibold tracking-widest text-amber-700">
            Simplifying. Empowering.
          </span>
        </div>
      </div>
    </div>
  );
}

export default Logo;
