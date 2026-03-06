// Admin email whitelist - only these emails can access the admin panel
export const ADMIN_EMAILS = [
  'admin@pbf.com',
  'admin2@pbf.com',
  'super-admin@pbf.com',
];

// Check if email is allowed to access admin panel
export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
}
