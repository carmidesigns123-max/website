function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <div className="w-10 h-10 bg-gradient-to-br from-amber-700 to-amber-900 rounded-lg flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-xl">C</span>
        </div>
      </div>
      <span className="text-2xl font-bold bg-gradient-to-r from-amber-800 to-stone-800 bg-clip-text text-transparent">
        Carmi Designs
      </span>
    </div>
  );
}

export default Logo;
