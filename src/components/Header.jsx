import { getYouTubeUrl } from '../utils/device';

const TUTORIAL_VIDEO_ID = '29o-ych59Os';

/**
 * Header component with title and tutorial link
 */
export default function Header() {
  const tutorialUrl = getYouTubeUrl(TUTORIAL_VIDEO_ID);

  return (
    <header className="text-center mb-8">
      {/* Main Title */}
      <div className="flex flex-col items-center gap-3 sm:gap-4 mb-4">
        {/* Sparkle Icon */}
        <span className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 
                        bg-gradient-to-br from-primary-500 to-purple-500 
                        rounded-2xl shadow-lg shadow-primary-900/30">
          <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </span>
        
        {/* Title Text */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold 
                       bg-gradient-to-r from-primary-400 via-primary-300 to-purple-400 
                       bg-clip-text text-transparent leading-tight">
          Bookmarklet Kode OTP
        </h1>
      </div>
      
      {/* Subtitle */}
      <p className="text-surface-400 text-sm sm:text-base mb-6 max-w-xl mx-auto">
        Generate kode OTP otomatis untuk DAPODIK, SDM, INFO GTK dan SIASN
      </p>
      
      {/* Tutorial Button */}
      <a
        href={tutorialUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-2.5 
                   bg-surface-800/50 hover:bg-surface-700/70
                   border border-surface-600 hover:border-primary-500/50
                   rounded-xl font-medium text-primary-300 hover:text-primary-200
                   transition-all duration-300 
                   hover:shadow-lg hover:shadow-primary-900/20
                   focus:outline-none focus:ring-2 focus:ring-primary-500/50"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
        </svg>
        <span>Tutorial</span>
      </a>
    </header>
  );
}
