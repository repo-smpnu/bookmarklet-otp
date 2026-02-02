import { useState } from 'react';
import OTPPlatformSelector from './OTPPlatformSelector';
import CopyButton from './CopyButton';
import CustomModal from './CustomModal';
import { generateBookmarklet, validateSecret, validateBookmarkletName } from '../utils/bookmarklet';

/**
 * Bookmarklet Generator component
 * Allows users to create OTP bookmarklets for different platforms
 */
export default function BookmarkletGenerator() {
  // Form state
  const [secret, setSecret] = useState('');
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState('dapodik');
  
  // Result state
  const [bookmarkletUrl, setBookmarkletUrl] = useState('');
  const [showResult, setShowResult] = useState(false);
  
  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const showAlert = (message) => {
    setModalMessage(message);
    setModalOpen(true);
  };

  const handleGenerate = () => {
    // Validate secret
    const secretValidation = validateSecret(secret);
    if (!secretValidation.isValid) {
      showAlert(secretValidation.message);
      return;
    }

    // Validate name
    const nameValidation = validateBookmarkletName(name);
    if (!nameValidation.isValid) {
      showAlert(nameValidation.message);
      return;
    }

    try {
      const url = generateBookmarklet(secret.trim(), platform);
      setBookmarkletUrl(url);
      setShowResult(true);
    } catch (error) {
      showAlert(`Error: ${error.message}`);
    }
  };

  const handleSecretChange = (e) => {
    setSecret(e.target.value);
    // Hide result when input changes
    if (showResult) setShowResult(false);
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
    if (showResult) setShowResult(false);
  };

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-primary-300 mb-2 flex items-center gap-3">
          <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 
                          flex items-center justify-center shadow-md shadow-primary-900/30">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          </span>
          <span>Generator Bookmarklet</span>
        </h2>
        <p className="text-surface-400 text-sm sm:text-base">
          Hasilkan kode OTP dari secret Anda. Kode akan terisi otomatis pada form yang sesuai.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-5">
        {/* Secret Input */}
        <div className="space-y-2">
          <label htmlFor="secret" className="block text-sm font-medium text-surface-300">
            Kode Secret
          </label>
          <input
            type="text"
            id="secret"
            value={secret}
            onChange={handleSecretChange}
            placeholder="Masukkan Kode Secret (Base32)"
            className="w-full px-4 py-3 
                       bg-surface-900/50 border-2 border-surface-700 
                       rounded-xl text-surface-200 placeholder-surface-500
                       focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20
                       transition-all duration-200"
            autoComplete="off"
            spellCheck="false"
          />
        </div>

        {/* Name Input */}
        <div className="space-y-2">
          <label htmlFor="bookmarklet-name" className="block text-sm font-medium text-surface-300">
            Nama Bookmarklet
          </label>
          <input
            type="text"
            id="bookmarklet-name"
            value={name}
            onChange={handleNameChange}
            placeholder="Masukkan Nama Bookmarklet"
            className="w-full px-4 py-3 
                       bg-surface-900/50 border-2 border-surface-700 
                       rounded-xl text-surface-200 placeholder-surface-500
                       focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20
                       transition-all duration-200"
            autoComplete="off"
          />
        </div>

        {/* Platform Selector */}
        <OTPPlatformSelector selected={platform} onChange={setPlatform} />

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          className="w-full py-3.5 px-4
                     bg-gradient-to-r from-primary-600 to-purple-600
                     hover:from-primary-500 hover:to-purple-500
                     text-white font-bold rounded-xl
                     shadow-lg shadow-primary-900/30
                     hover:shadow-xl hover:shadow-primary-900/40
                     transform hover:scale-[1.02] active:scale-[0.98]
                     transition-all duration-200
                     focus:outline-none focus:ring-4 focus:ring-primary-500/30"
        >
          Generate Bookmarklet
        </button>

        {/* Result */}
        {showResult && bookmarkletUrl && (
          <div className="animate-slide-up p-4 bg-surface-900/70 border border-surface-700 rounded-xl">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-surface-400 text-sm shrink-0">Bookmarklet:</span>
                <a
                  href={bookmarkletUrl}
                  className="font-semibold text-primary-300 hover:text-primary-200 
                             truncate transition-colors duration-200"
                  title="Drag ke bookmark bar untuk menyimpan"
                >
                  {name}
                </a>
              </div>
              <CopyButton textToCopy={bookmarkletUrl} />
            </div>
            <p className="text-xs text-surface-500 mt-3">
              💡 Tip: Drag link di atas ke bookmark bar browser Anda untuk menyimpan
            </p>
          </div>
        )}
      </div>

      {/* Modal */}
      <CustomModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        message={modalMessage}
      />
    </section>
  );
}
