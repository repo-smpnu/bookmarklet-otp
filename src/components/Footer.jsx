/**
 * Footer component with credits
 */
export default function Footer() {
  return (
    <footer className="text-center mt-10 pt-6 border-t border-surface-700/50">
      {/* Credits - Stacked on mobile, inline on desktop */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-0 text-sm text-surface-500">
        {/* Powered by */}
        <span className="flex items-center gap-1">
          <span>Powered by</span>
          <a
            href="https://www.youtube.com/@danie_lung?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-400 hover:text-primary-300 transition-colors duration-200"
          >
            @danie_lung
          </a>
        </span>
        
        {/* Separator - hidden on mobile */}
        <span className="hidden sm:inline mx-2 text-surface-600">|</span>
        
        {/* Redesign by */}
        <span className="flex items-center gap-1">
          <span>Redesign by</span>
          <a
            href="https://www.instagram.com/smpnuassalafieunggulan/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-400 hover:text-primary-300 transition-colors duration-200"
          >
            @Staff SMP
          </a>
        </span>
      </div>
      
      {/* Copyright */}
      <p className="text-xs text-surface-600 mt-3">
        React rebuild © {new Date().getFullYear()}
      </p>
    </footer>
  );
}
