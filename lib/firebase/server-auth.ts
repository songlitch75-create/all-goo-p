import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth, type DecodedIdToken } from 'firebase-admin/auth';
import firebaseConfig from '../../firebase-applet-config.json';

if (!getApps().length) {
  initializeApp({
    projectId: firebaseConfig.projectId,
  });
}

const adminAuth = getAuth();

export const BOOTSTRAPPED_ADMIN_EMAIL = 'songlitch75@gmail.com';

export async function verifyBearerToken(
  authHeader: string | null
): Promise<DecodedIdToken | null> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) return null;

  try {
    return await adminAuth.verifyIdToken(token);
  } catch (error) {
    console.error('Token verification failed:', error);
    return null;
  }
}

export function isVerifiedAdminToken(decoded: DecodedIdToken | null): boolean {
  if (!decoded) return false;
  return (
    decoded.email_verified === true &&
    decoded.email === BOOTSTRAPPED_ADMIN_EMAIL
  );
}
