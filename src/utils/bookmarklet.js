/**
 * Bookmarklet Generator Utilities
 * Generates JavaScript bookmarklets for OTP auto-fill
 */

/**
 * Platform configuration for OTP form field IDs
 */
export const PLATFORMS = {
  dapodik: {
    id: 'kode2fa',
    label: 'Dapodik',
    description: 'Dapodik 2FA Input',
    type: 'single'
  },
  sdm: {
    id: 'totp_code',
    label: 'SDM',
    description: 'SDM TOTP Input',
    type: 'single'
  },
  infogtk: {
    id: 'infogtk',
    label: 'InfoGTK',
    description: 'InfoGTK OTP Input (multiple fields)',
    type: 'multi',
    selector: '#otpForm .otp-input'
  },
  siasn: {
    id: 'otp',
    label: 'SIASN',
    description: 'SIASN OTP Input',
    type: 'single'
  }
};

/**
 * Generate the JavaScript code for the bookmarklet (single input field)
 * @param {string} secret - Base32 encoded secret key
 * @param {string} targetId - Target input element ID
 * @returns {string} - JavaScript code string
 */
function generateSingleFieldCode(secret, targetId) {
  return `var secretKey="${secret}";function base32Decode(e){for(var t=e.toUpperCase().replace(/=+$/,"").replace(/\\s+/g,""),r=0,n=0,a=[],o=0;o<t.length;o++){var c="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(t[o]);if(-1===c)throw new Error("Invalid Base32 character: "+t[o]);n=n<<5|c,(r+=5)>=8&&(a.push(n>>>r-8&255),r-=8)}return new Uint8Array(a)}function intToBuffer(e){var t=new ArrayBuffer(8),r=new DataView(t),n=Math.floor(e/Math.pow(2,32)),a=e>>>0;return r.setUint32(0,n),r.setUint32(4,a),new Uint8Array(t)}function generateTOTP(e,t,r,n){t=t||6,r=r||30,n=n||"SHA-1";var a=base32Decode(e),o=Math.floor(Date.now()/1e3),c=intToBuffer(Math.floor(o/r));return crypto.subtle.importKey("raw",a,{name:"HMAC",hash:{name:n}},!1,["sign"]).then(function(e){return crypto.subtle.sign("HMAC",e,c)}).then(function(e){var r=new Uint8Array(e),n=15&r[r.length-1];return(((127&r[n])<<24|(255&r[n+1])<<16|(255&r[n+2])<<8|255&r[n+3])%Math.pow(10,t)).toString().padStart(t,"0")})}generateTOTP(secretKey).then(function(e){var targetElement=document.getElementById("${targetId}");if(targetElement){targetElement.value=e}else{alert("Elemen dengan ID '${targetId}' tidak ditemukan.")}}).catch(function(e){alert("Error: "+e.message)});`;
}

/**
 * Generate the JavaScript code for InfoGTK (multiple input fields)
 * @param {string} secret - Base32 encoded secret key
 * @param {string} selector - CSS selector for OTP input fields
 * @returns {string} - JavaScript code string
 */
function generateMultiFieldCode(secret, selector) {
  return `var secretKey="${secret}";var jadiKey="";function base32Decode(e){for(var t=e.toUpperCase().replace(/=+$/,"").replace(/\\s+/g,""),r=0,n=0,a=[],o=0;o<t.length;o++){var c="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(t[o]);if(-1===c)throw new Error("Invalid Base32 character: "+t[o]);n=n<<5|c,(r+=5)>=8&&(a.push(n>>>r-8&255),r-=8)}return new Uint8Array(a)}function intToBuffer(e){var t=new ArrayBuffer(8),r=new DataView(t),n=Math.floor(e/Math.pow(2,32)),a=e>>>0;return r.setUint32(0,n),r.setUint32(4,a),new Uint8Array(t)}function generateTOTP(e,t,r,n){t=t||6,r=r||30,n=n||"SHA-1";var a=base32Decode(e),o=Math.floor(Date.now()/1e3),c=intToBuffer(Math.floor(o/r));return crypto.subtle.importKey("raw",a,{name:"HMAC",hash:{name:n}},!1,["sign"]).then(function(e){return crypto.subtle.sign("HMAC",e,c)}).then(function(e){var r=new Uint8Array(e),n=15&r[r.length-1];return(((127&r[n])<<24|(255&r[n+1])<<16|(255&r[n+2])<<8|255&r[n+3])%Math.pow(10,t)).toString().padStart(t,"0")})}generateTOTP(secretKey).then(function(e){jadiKey=e;var inputs=document.querySelectorAll("${selector}");if(inputs.length>0){jadiKey.split("").forEach(function(c,i){if(inputs[i])inputs[i].value=c})}else{alert("Elemen OTP tidak ditemukan.")}}).catch(function(e){alert("Error: "+e.message)});`;
}

/**
 * Generate the JavaScript code for the bookmarklet
 * This code will be executed when the bookmarklet is clicked
 * @param {string} secret - Base32 encoded secret key
 * @param {Object} platformConfig - Platform configuration object
 * @returns {string} - JavaScript code string
 */
function generateBookmarkletCode(secret, platformConfig) {
  if (platformConfig.type === 'multi') {
    return generateMultiFieldCode(secret, platformConfig.selector);
  }
  return generateSingleFieldCode(secret, platformConfig.id);
}

/**
 * Generate a complete bookmarklet URL
 * @param {string} secret - Base32 encoded secret key
 * @param {string} platform - Platform key (dapodik, sdm, infogtk, siasn)
 * @returns {string} - Complete bookmarklet URL (javascript: protocol)
 */
export function generateBookmarklet(secret, platform) {
  const platformConfig = PLATFORMS[platform];
  
  if (!platformConfig) {
    throw new Error(`Invalid platform: ${platform}`);
  }
  
  const code = generateBookmarkletCode(secret, platformConfig);
  const encodedCode = encodeURIComponent(code);
  
  return `javascript:(function(){${encodedCode}})();`;
}

/**
 * Validate a secret key format
 * @param {string} secret - Secret key to validate
 * @returns {Object} - Validation result with isValid and message
 */
export function validateSecret(secret) {
  if (!secret || secret.trim() === '') {
    return {
      isValid: false,
      message: 'Masukkan kode secret terlebih dahulu.'
    };
  }
  
  // Clean the secret
  const cleanedSecret = secret.toUpperCase().replace(/\s+/g, '').replace(/=+$/, '');
  
  // Check for valid Base32 characters
  const validBase32Regex = /^[A-Z2-7]+$/;
  if (!validBase32Regex.test(cleanedSecret)) {
    return {
      isValid: false,
      message: 'Secret key mengandung karakter tidak valid. Gunakan hanya A-Z dan 2-7.'
    };
  }
  
  return {
    isValid: true,
    message: 'Valid'
  };
}

/**
 * Validate a bookmarklet name
 * @param {string} name - Name to validate
 * @returns {Object} - Validation result with isValid and message
 */
export function validateBookmarkletName(name) {
  if (!name || name.trim() === '') {
    return {
      isValid: false,
      message: 'Masukkan nama bookmark terlebih dahulu.'
    };
  }
  
  return {
    isValid: true,
    message: 'Valid'
  };
}
