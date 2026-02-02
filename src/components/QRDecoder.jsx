import { useState, useRef } from 'react';
import CopyButton from './CopyButton';
import { decodeQRFromFile, processQRContent } from '../utils/qrDecoder';

/**
 * QR Code Decoder component
 * Decodes Google Authenticator QR codes and extracts OTP secrets
 */
export default function QRDecoder() {
  const [accounts, setAccounts] = useState([]);
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [message, setMessage] = useState('Silakan Upload QR Google Authenticator');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setStatus('error');
      setMessage('❌ File harus berupa gambar');
      setAccounts([]);
      return;
    }

    setStatus('loading');
    setMessage('Memproses QR code...');
    setAccounts([]);

    try {
      // Decode QR from image
      const qrContent = await decodeQRFromFile(file);

      if (!qrContent) {
        setStatus('error');
        setMessage('❌ QR code tidak terbaca. Pastikan gambar jelas dan berisi QR code valid.');
        return;
      }

      // Process QR content
      const result = await processQRContent(qrContent);

      if (!result.success) {
        setStatus('error');
        setMessage(`⚠️ ${result.error}`);
        return;
      }

      setStatus('success');
      setMessage(`✅ Berhasil membaca ${result.accounts.length} akun`);
      setAccounts(result.accounts);
    } catch (error) {
      setStatus('error');
      setMessage(`❌ Error: ${error.message}`);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-primary-300 mb-2 flex items-center gap-3">
          <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 
                          flex items-center justify-center shadow-md shadow-purple-900/30">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
          </span>
          <span>Google Authenticator QR Decoder</span>
        </h2>
        <p className="text-surface-400 text-sm sm:text-base">
          Unggah gambar QR 2FA untuk mengekstrak akun dan secret. 
          Jika sudah punya secret, gunakan generator di atas.
        </p>
      </div>

      {/* Upload Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-xl p-8
          transition-all duration-200 text-center
          ${dragActive 
            ? 'border-primary-500 bg-primary-900/20' 
            : 'border-surface-600 hover:border-surface-500 bg-surface-900/30'
          }
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Upload Icon */}
        <div className="mb-4">
          <svg
            className={`w-12 h-12 mx-auto ${dragActive ? 'text-primary-400' : 'text-surface-500'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>

        {/* Upload Button */}
        <button
          onClick={handleButtonClick}
          className="px-6 py-3
                     bg-gradient-to-r from-primary-600 to-primary-700
                     hover:from-primary-500 hover:to-primary-600
                     text-white font-semibold rounded-xl
                     transition-all duration-200
                     focus:outline-none focus:ring-2 focus:ring-primary-500/50"
        >
          Pilih File QR Code
        </button>

        <p className="mt-3 text-sm text-surface-500">
          atau drag & drop gambar ke sini
        </p>
      </div>

      {/* Output Area */}
      <div
        className={`
          p-4 rounded-xl font-mono text-sm
          border border-surface-700 bg-surface-900
          max-h-72 overflow-y-auto
          ${status === 'error' ? 'text-red-400' : ''}
          ${status === 'success' ? 'text-green-400' : ''}
          ${status === 'loading' ? 'text-yellow-400' : ''}
          ${status === 'idle' ? 'text-surface-400' : ''}
        `}
      >
        {/* Status Message */}
        {(status === 'idle' || status === 'loading' || status === 'error' || accounts.length === 0) && (
          <p>{message}</p>
        )}

        {/* Accounts List */}
        {status === 'success' && accounts.length > 0 && (
          <div className="space-y-4">
            <p className="text-green-400 mb-4">{message}</p>
            
            {accounts.map((account, index) => (
              <div
                key={index}
                className={`
                  text-left py-3 space-y-1
                  ${index < accounts.length - 1 ? 'border-b border-surface-700' : ''}
                `}
              >
                <p className="text-primary-300">📌 Akun {index + 1}</p>
                <p className="text-surface-300">
                  <span className="text-surface-500">Nama   : </span>
                  {account.name || '(tidak ada)'}
                </p>
                <p className="text-surface-300">
                  <span className="text-surface-500">Issuer : </span>
                  {account.issuer}
                </p>
                
                <div className="flex items-center justify-between gap-3 mt-2">
                  <p className="text-green-400 truncate flex-1">
                    <span className="text-surface-500">Secret : </span>
                    {account.secret}
                  </p>
                  <CopyButton textToCopy={account.secret} size="sm" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
