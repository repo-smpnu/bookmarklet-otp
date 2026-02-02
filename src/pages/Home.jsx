import Header from '../components/Header';
import Footer from '../components/Footer';
import BookmarkletGenerator from '../components/BookmarkletGenerator';
import QRDecoder from '../components/QRDecoder';
import PrivacyNotice from '../components/PrivacyNotice';
import PrivacyBanner from '../components/PrivacyBanner';

/**
 * Home Page
 * Main single-page layout assembling all sections
 */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Privacy Notice Modal (shown once) */}
      <PrivacyNotice />
      
      {/* Privacy Banner (always visible) */}
      <PrivacyBanner />
      
      {/* Main Container */}
      <main className="flex-1 container mx-auto max-w-3xl px-4 py-8 sm:py-12">
        {/* Glass Card */}
        <div className="bg-surface-800/40 backdrop-blur-sm border border-surface-700/50 
                        rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10
                        shadow-2xl shadow-black/20">
          
          {/* Header Section */}
          <Header />
          
          {/* Divider */}
          <hr className="border-surface-700/50 my-8" />
          
          {/* Bookmarklet Generator Section */}
          <BookmarkletGenerator />
          
          {/* Divider */}
          <hr className="border-surface-700/50 my-8" />
          
          {/* QR Decoder Section */}
          <QRDecoder />
          
          {/* Footer Section */}
          <Footer />
          
        </div>
      </main>
    </div>
  );
}
