/**
 * Device Detection Utilities
 * Detect mobile/desktop for platform-specific behavior
 */

/**
 * Check if the current device is mobile
 * @returns {boolean} - True if mobile device
 */
export function isMobileDevice() {
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
}

/**
 * Get the appropriate YouTube URL based on device
 * @param {string} videoId - YouTube video ID
 * @returns {string} - YouTube URL (app scheme for mobile, web URL for desktop)
 */
export function getYouTubeUrl(videoId) {
  if (isMobileDevice()) {
    // URI scheme to open YouTube app directly on mobile
    return `vnd.youtube://watch?v=${videoId}`;
  }
  // Standard web URL for desktop
  return `https://www.youtube.com/watch?v=${videoId}`;
}

/**
 * Get device type string
 * @returns {string} - 'mobile' or 'desktop'
 */
export function getDeviceType() {
  return isMobileDevice() ? 'mobile' : 'desktop';
}

/**
 * Check if touch is supported
 * @returns {boolean} - True if touch is supported
 */
export function isTouchDevice() {
  return (
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    navigator.msMaxTouchPoints > 0
  );
}
