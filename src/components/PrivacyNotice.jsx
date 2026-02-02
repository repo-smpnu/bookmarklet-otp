import { useState, useEffect } from 'react';

/**
 * Privacy Notice component
 * Informs users that their data is processed locally and never stored
 * Shows on every page load/refresh
 */
export default function PrivacyNotice() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Show popup on every page load with small delay for better UX
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
  };

  const handleLearnMore = () => {
    setIsExpanded(true);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="w-full max-w-md my-auto bg-gradient-to-b from-surface-800 to-surface-900 
                      border border-surface-600/50 rounded-2xl shadow-2xl shadow-black/50 
                      animate-scale-in max-h-[90vh] flex flex-col">
        
        {/* Header with Icon - Fixed */}
        <div className="flex-shrink-0 bg-gradient-to-r from-primary-600/20 to-purple-600/20 
                        border-b border-surface-700/50 p-5 sm:p-6 text-center">
          {/* Shield Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 
                          bg-gradient-to-br from-primary-500 to-purple-500 
                          rounded-2xl mb-4 shadow-lg shadow-primary-900/30">
            <svg 
              className="w-8 h-8 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" 
              />
            </svg>
          </div>
          
          <h2 className="text-lg sm:text-xl font-bold text-white mb-1">
            🔒 Privasi & Keamanan Data
          </h2>
          <p className="text-primary-300 text-xs sm:text-sm">
            Informasi penting sebelum menggunakan aplikasi
          </p>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {/* Main Message */}
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500/20 
                            flex items-center justify-center">
              <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-surface-200 mb-1">
                Data Tidak Pernah Disimpan
              </h3>
              <p className="text-sm text-surface-400">
                Semua kode secret dan gambar QR yang Anda masukkan <strong className="text-primary-300">tidak pernah dikirim ke server</strong> manapun.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 
                            flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.321A1 1 0 0113 17H7a1 1 0 01-.684-1.732l.804-.321.123-.489H5a2 2 0 01-2-2V5zm4 0a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-surface-200 mb-1">
                Proses 100% di Browser
              </h3>
              <p className="text-sm text-surface-400">
                Seluruh proses enkripsi dan dekripsi berjalan <strong className="text-primary-300">sepenuhnya di perangkat Anda</strong> menggunakan Web Crypto API.
              </p>
            </div>
          </div>

          {/* Expanded Details */}
          {isExpanded && (
            <div className="mt-4 p-4 bg-surface-800/50 rounded-xl border border-surface-700/50 
                            space-y-3 animate-slide-up">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 
                                flex items-center justify-center">
                  <svg className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-surface-200 mb-1">
                    Open Source
                  </h3>
                  <p className="text-sm text-surface-400">
                    Kode sumber aplikasi ini dapat diverifikasi untuk memastikan keamanan dan transparansi.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-500/20 
                                flex items-center justify-center">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-surface-200 mb-1">
                    Tetap Berhati-hati
                  </h3>
                  <p className="text-sm text-surface-400">
                    Meskipun aman, <strong className="text-yellow-300">jangan bagikan</strong> secret key OTP Anda kepada siapapun.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Info Badge */}
          <div className="flex items-center gap-2 p-3 bg-primary-900/30 rounded-xl 
                          border border-primary-700/30">
            <svg className="w-5 h-5 text-primary-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <p className="text-xs text-primary-300">
              Aplikasi ini berjalan offline setelah dimuat. Anda dapat menutup koneksi internet dan tetap menggunakannya.
            </p>
          </div>
        </div>

        {/* Actions - Fixed at bottom */}
        <div className="flex-shrink-0 p-4 sm:p-6 pt-0 flex flex-col sm:flex-row gap-3 border-t border-surface-700/30 bg-surface-900/50">
          {!isExpanded && (
            <button
              onClick={handleLearnMore}
              className="flex-1 py-2.5 px-4 
                         bg-surface-700 hover:bg-surface-600
                         text-surface-300 font-medium rounded-xl
                         transition-all duration-200
                         focus:outline-none focus:ring-2 focus:ring-surface-500/50"
            >
              Pelajari Lebih Lanjut
            </button>
          )}
          <button
            onClick={handleDismiss}
            className={`${isExpanded ? 'w-full' : 'flex-1'} py-2.5 px-4 
                       bg-gradient-to-r from-primary-600 to-purple-600
                       hover:from-primary-500 hover:to-purple-500
                       text-white font-semibold rounded-xl
                       transition-all duration-200
                       focus:outline-none focus:ring-2 focus:ring-primary-500/50`}
          >
            Saya Mengerti
          </button>
        </div>
      </div>
    </div>
  );
}
