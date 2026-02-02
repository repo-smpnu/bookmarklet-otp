/**
 * OTP Utilities
 * TOTP generation using Web Crypto API
 * Base32 encoding/decoding functions
 */

/**
 * Decode a Base32 encoded string to Uint8Array
 * @param {string} encoded - Base32 encoded string
 * @returns {Uint8Array} - Decoded bytes
 */
export function base32Decode(encoded) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const cleanedInput = encoded.toUpperCase().replace(/=+$/, '').replace(/\s+/g, '');
  
  let bits = 0;
  let value = 0;
  const output = [];
  
  for (let i = 0; i < cleanedInput.length; i++) {
    const char = cleanedInput[i];
    const charIndex = alphabet.indexOf(char);
    
    if (charIndex === -1) {
      throw new Error(`Invalid Base32 character: ${char}`);
    }
    
    value = (value << 5) | charIndex;
    bits += 5;
    
    if (bits >= 8) {
      output.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  
  return new Uint8Array(output);
}

/**
 * Encode a Uint8Array to Base32 string
 * @param {Uint8Array} bytes - Bytes to encode
 * @returns {string} - Base32 encoded string
 */
export function base32Encode(bytes) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let bits = 0;
  let value = 0;
  let output = '';
  
  for (let i = 0; i < bytes.length; i++) {
    value = (value << 8) | bytes[i];
    bits += 8;
    
    while (bits >= 5) {
      output += alphabet[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  
  if (bits > 0) {
    output += alphabet[(value << (5 - bits)) & 31];
  }
  
  return output;
}

/**
 * Convert an integer to an 8-byte buffer (big-endian)
 * @param {number} num - Number to convert
 * @returns {Uint8Array} - 8-byte buffer
 */
export function intToBuffer(num) {
  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);
  const high = Math.floor(num / Math.pow(2, 32));
  const low = num >>> 0;
  view.setUint32(0, high);
  view.setUint32(4, low);
  return new Uint8Array(buffer);
}

/**
 * Generate a TOTP code using Web Crypto API
 * @param {string} secret - Base32 encoded secret key
 * @param {number} digits - Number of digits (default: 6)
 * @param {number} period - Time period in seconds (default: 30)
 * @param {string} algorithm - Hash algorithm (default: 'SHA-1')
 * @returns {Promise<string>} - Generated TOTP code
 */
export async function generateTOTP(secret, digits = 6, period = 30, algorithm = 'SHA-1') {
  const secretBytes = base32Decode(secret);
  const currentTime = Math.floor(Date.now() / 1000);
  const counter = intToBuffer(Math.floor(currentTime / period));
  
  // Import the key for HMAC
  const key = await crypto.subtle.importKey(
    'raw',
    secretBytes,
    { name: 'HMAC', hash: { name: algorithm } },
    false,
    ['sign']
  );
  
  // Sign the counter with HMAC
  const signature = await crypto.subtle.sign('HMAC', key, counter);
  const hmacResult = new Uint8Array(signature);
  
  // Dynamic truncation
  const offset = hmacResult[hmacResult.length - 1] & 0x0f;
  const code = (
    ((hmacResult[offset] & 0x7f) << 24) |
    ((hmacResult[offset + 1] & 0xff) << 16) |
    ((hmacResult[offset + 2] & 0xff) << 8) |
    (hmacResult[offset + 3] & 0xff)
  ) % Math.pow(10, digits);
  
  return code.toString().padStart(digits, '0');
}

/**
 * Calculate remaining seconds until next TOTP period
 * @param {number} period - Time period in seconds (default: 30)
 * @returns {number} - Remaining seconds
 */
export function getRemainingSeconds(period = 30) {
  return period - (Math.floor(Date.now() / 1000) % period);
}
