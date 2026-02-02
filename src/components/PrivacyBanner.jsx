/**
 * Privacy Info Banner component
 * Small persistent banner to remind users about data privacy
 * Sticky at top when scrolling
 */
export default function PrivacyBanner() {
  return (
    <div className="sticky top-0 z-40
                    flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 
                    py-2 px-3 sm:px-4
                    bg-gradient-to-r from-green-900/40 via-surface-900/95 to-green-900/40
                    backdrop-blur-md border-b border-green-700/30
                    shadow-lg shadow-black/20">
      {/* Lock Icon + Badge */}
      <div className="flex items-center gap-1.5">
        <svg 
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400 flex-shrink-0" 
          fill="currentColor" 
          viewBox="0 0 20 20"
        >
          <path 
            fillRule="evenodd" 
            d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" 
            clipRule="evenodd" 
          />
        </svg>
        <span className="text-xs sm:text-sm font-semibold text-green-400">
          100% Client-Side
        </span>
      </div>
      
      {/* Separator - hidden on mobile */}
      <span className="hidden sm:inline text-green-600/50">•</span>
      
      {/* Description */}
      <p className="text-[11px] sm:text-xs text-surface-400 text-center leading-tight">
        Data Anda tidak pernah dikirim ke server manapun
      </p>
    </div>
  );
}
