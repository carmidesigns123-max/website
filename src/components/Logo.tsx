function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-start gap-0.5 ${className}`}>
      <div className="flex items-center gap-2">
        <div className="relative">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-700 to-amber-900 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-xl">C</span>
          </div>
        </div>
        <span className="text-2xl font-bold bg-gradient-to-r from-amber-800 to-stone-800 bg-clip-text text-transparent">
          Carmi Designs
        </span>
      </div>
      <span className="text-xs font-semibold tracking-widest text-amber-700 ml-0.5">
        Simplifying. Empowering.
      </span>
    </div>
  );
}

export default Logo;
