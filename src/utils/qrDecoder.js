/**
 * QR Code Decoder Utilities
 * Handles both otpauth:// URLs and Google Authenticator migration payloads
 */

import jsQR from 'jsqr';
import protobuf from 'protobufjs';
import { base32Encode } from './otp';

/**
 * Protobuf schema for Google Authenticator migration payload
 */
const migrationSchema = {
  nested: {
    MigrationPayload: {
      fields: {
        otpParameters: { rule: 'repeated', type: 'OtpParameters', id: 1 }
      }
    },
    OtpParameters: {
      fields: {
        secret: { type: 'bytes', id: 1 },
        name: { type: 'string', id: 2 },
        issuer: { type: 'string', id: 3 }
      }
    }
  }
};

/**
 * Decode QR code from an image file
 * @param {File} file - Image file to decode
 * @returns {Promise<string|null>} - Decoded QR content or null
 */
export async function decodeQRFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const img = new Image();
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);
        
        if (code) {
          resolve(code.data);
        } else {
          resolve(null);
        }
      };
      
      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };
      
      img.src = e.target.result;
    };
    
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    
    reader.readAsDataURL(file);
  });
}

/**
 * Parse an otpauth:// URL
 * @param {string} url - otpauth URL string
 * @returns {Object} - Parsed OTP parameters
 */
export function parseOtpAuthUrl(url) {
  const parsed = new URL(url);
  const secret = parsed.searchParams.get('secret');
  const issuer = parsed.searchParams.get('issuer') || '(tidak ada)';
  const label = decodeURIComponent(parsed.pathname.replace(/^\/\//, ''));
  
  return {
    secret,
    issuer,
    name: label
  };
}

/**
 * Parse Google Authenticator migration payload
 * @param {string} qrText - QR code content with migration data
 * @returns {Promise<Array>} - Array of OTP accounts
 */
export async function parseMigrationPayload(qrText) {
  const url = new URL(qrText);
  let dataParam = url.searchParams.get('data');
  
  if (!dataParam) {
    throw new Error('Parameter data= tidak ditemukan.');
  }
  
  // Fix Base64 encoding issues
  dataParam = dataParam
    .replace(/ /g, '+')
    .replace(/%20/g, '+')
    .replace(/%2B/gi, '+');
  
  // Decode Base64 to binary
  const binary = atob(dataParam);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  
  // Decode protobuf
  const root = protobuf.Root.fromJSON(migrationSchema);
  const MigrationPayload = root.lookupType('MigrationPayload');
  const payload = MigrationPayload.decode(bytes);
  
  if (!payload.otpParameters || payload.otpParameters.length === 0) {
    throw new Error('Tidak ada akun ditemukan di payload migrasi.');
  }
  
  // Convert to array of account objects
  return payload.otpParameters.map((param) => ({
    name: param.name || '',
    issuer: param.issuer || '(tidak ada)',
    secret: base32Encode(param.secret)
  }));
}

/**
 * Process QR code content and extract OTP accounts
 * @param {string} qrText - QR code content
 * @returns {Promise<Object>} - Processing result with accounts or error
 */
export async function processQRContent(qrText) {
  try {
    // Check if it's a standard otpauth:// URL
    if (qrText.startsWith('otpauth://')) {
      const account = parseOtpAuthUrl(qrText);
      
      if (!account.secret) {
        return {
          success: false,
          error: 'Secret tidak ditemukan di QR.'
        };
      }
      
      return {
        success: true,
        type: 'otpauth',
        accounts: [account]
      };
    }
    
    // Try parsing as Google Authenticator migration payload
    const accounts = await parseMigrationPayload(qrText);
    
    return {
      success: true,
      type: 'migration',
      accounts
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}
