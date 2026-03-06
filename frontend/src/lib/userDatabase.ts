// In-memory user database (for development)
// In production, use a database like MongoDB, PostgreSQL, etc.

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  createdAt: number;
}

const userDatabase = new Map<string, StoredUser>();

/**
 * Hash a password (simple version for development)
 * In production, use bcrypt or similar
 */
function hashPassword(password: string): string {
  // Simple hash for development - in production use bcrypt
  return Buffer.from(password).toString('base64');
}

/**
 * Verify a password against a hash
 */
function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

/**
 * Create a new user account
 */
export function createUser(
  name: string,
  email: string,
  password: string,
  role: string = 'user'
): StoredUser {
  const lowerEmail = email.toLowerCase();

  // Check if user already exists
  if (userDatabase.has(lowerEmail)) {
    throw new Error('User with this email already exists');
  }

  const user: StoredUser = {
    id: Math.random().toString(36).substr(2, 9),
    name,
    email: lowerEmail,
    passwordHash: hashPassword(password),
    role,
    createdAt: Date.now(),
  };

  userDatabase.set(lowerEmail, user);
  return user;
}

/**
 * Get user by email and verify password
 */
export function authenticateUser(email: string, password: string): StoredUser | null {
  const lowerEmail = email.toLowerCase();
  const user = userDatabase.get(lowerEmail);

  if (!user) {
    return null; // User doesn't exist
  }

  if (!verifyPassword(password, user.passwordHash)) {
    return null; // Password incorrect
  }

  return user;
}

/**
 * Get user by email
 */
export function getUserByEmail(email: string): StoredUser | null {
  const lowerEmail = email.toLowerCase();
  return userDatabase.get(lowerEmail) || null;
}

/**
 * Check if email is registered
 */
export function isUserRegistered(email: string): boolean {
  const lowerEmail = email.toLowerCase();
  return userDatabase.has(lowerEmail);
}

/**
 * Get all users (for debugging)
 */
export function getAllUsers(): StoredUser[] {
  return Array.from(userDatabase.values());
}
