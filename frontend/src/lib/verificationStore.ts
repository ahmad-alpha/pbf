// In-memory storage for verification codes (for development)
// In production, use a database like MongoDB, PostgreSQL, etc.

interface VerificationData {
  code: string;
  email: string;
  createdAt: number;
  attempts: number;
  isNewAccount: boolean;
}

const verificationCodes = new Map<string, VerificationData>();
const userAccounts = new Map<string, { createdAt: number }>();

const CODE_EXPIRY_TIME = 10 * 60 * 1000; // 10 minutes
const MAX_ATTEMPTS = 5;

/**
 * Store a verification code for an email
 */
export function storeVerificationCode(
  email: string,
  code: string,
  isNewAccount: boolean = false
): boolean {
  try {
    verificationCodes.set(email, {
      code,
      email,
      createdAt: Date.now(),
      attempts: 0,
      isNewAccount,
    });
    return true;
  } catch (error) {
    console.error('Error storing verification code:', error);
    return false;
  }
}

/**
 * Verify a code for an email
 */
export function verifyCode(email: string, code: string): boolean {
  const data = verificationCodes.get(email);

  if (!data) {
    return false;
  }

  // Check if code is expired
  if (Date.now() - data.createdAt > CODE_EXPIRY_TIME) {
    verificationCodes.delete(email);
    return false;
  }

  // Check if max attempts exceeded
  if (data.attempts >= MAX_ATTEMPTS) {
    verificationCodes.delete(email);
    return false;
  }

  // Verify the code
  if (data.code !== code) {
    data.attempts++;
    return false;
  }

  // Code is valid - remove it and mark email as verified
  verificationCodes.delete(email);

  // If new account, register it
  if (data.isNewAccount) {
    userAccounts.set(email, { createdAt: Date.now() });
  }

  return true;
}

/**
 * Check if an email is already registered
 */
export function isEmailRegistered(email: string): boolean {
  return userAccounts.has(email.toLowerCase());
}

/**
 * Register a new email account
 */
export function registerEmail(email: string): boolean {
  const lowerEmail = email.toLowerCase();
  if (isEmailRegistered(lowerEmail)) {
    return false; // Already registered
  }
  userAccounts.set(lowerEmail, { createdAt: Date.now() });
  return true;
}

/**
 * Get verification data (for debugging)
 */
export function getVerificationData(email: string): VerificationData | null {
  return verificationCodes.get(email) || null;
}

/**
 * Clear expired codes (cleanup)
 */
export function clearExpiredCodes(): void {
  const now = Date.now();
  for (const [email, data] of verificationCodes.entries()) {
    if (now - data.createdAt > CODE_EXPIRY_TIME) {
      verificationCodes.delete(email);
    }
  }
}

// Cleanup every 5 minutes
setInterval(clearExpiredCodes, 5 * 60 * 1000);
