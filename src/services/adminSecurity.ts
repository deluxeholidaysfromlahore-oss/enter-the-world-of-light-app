import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';

export const OWNER_ADMIN_EMAIL = 'deluxeholidaysfromlahore@gmail.com';
export const ADMIN_PIN_REGEX = /^\d{4}$/;
export const ADMIN_PIN_ITERATIONS = 100000;
export const ADMIN_PIN_ALGORITHM = 'PBKDF2-SHA256';
export const ADMIN_PIN_MAX_ATTEMPTS = 5;
export const ADMIN_PIN_LOCKOUT_MS = 60 * 1000;

export interface AdminAccessStatus {
  isAdmin: boolean;
  isOwner: boolean;
  email: string;
  label?: string;
  inviteStatus?: 'pending' | 'accepted';
}

export interface AdminInviteRecord {
  email: string;
  label?: string;
  addedBy: string;
  createdAt: string;
  status?: 'pending' | 'accepted';
  acceptedAt?: string;
  acceptedUid?: string;
  lastActiveAt?: string;
  ownerNotified?: boolean;
}

export interface AdminPinConfig {
  hash: string;
  salt: string;
  iterations: number;
  algorithm: typeof ADMIN_PIN_ALGORITHM;
  updatedBy: string;
  updatedAt: string;
  source?: 'personal' | 'legacy_owner';
}

export function normalizeEmail(email: string | null | undefined): string {
  return (email || '').trim().toLowerCase();
}

export function isValidEmailFormat(email: string): boolean {
  const normalized = normalizeEmail(email);
  return (
    normalized.length >= 5 &&
    normalized.length <= 256 &&
    /^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(normalized)
  );
}

export function isOwnerAdminUser(user: User | null | undefined): boolean {
  if (!user || !user.email || !user.emailVerified) return false;
  return normalizeEmail(user.email) === OWNER_ADMIN_EMAIL;
}

export async function checkIsAuthorizedAdmin(
  user: User | null | undefined
): Promise<AdminAccessStatus> {
  const email = normalizeEmail(user?.email);
  if (!user || !email || !user.emailVerified) {
    return { isAdmin: false, isOwner: false, email };
  }

  if (email === OWNER_ADMIN_EMAIL) {
    return { isAdmin: true, isOwner: true, email, label: 'Owner', inviteStatus: 'accepted' };
  }

  if (!isValidEmailFormat(email)) {
    return { isAdmin: false, isOwner: false, email };
  }

  try {
    const inviteSnap = await getDoc(doc(db, 'adminInvites', email));
    if (inviteSnap.exists()) {
      const data = inviteSnap.data() as Partial<AdminInviteRecord>;
      return {
        isAdmin: true,
        isOwner: false,
        email,
        label: data.label || 'Invited Admin',
        inviteStatus: data.status === 'accepted' ? 'accepted' : 'pending',
      };
    }
  } catch {
    // Non-admins receive permission-denied or offline errors; fail closed without exposing details.
  }

  return { isAdmin: false, isOwner: false, email };
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.trim().toLowerCase();
  const out = new Uint8Array(Math.floor(clean.length / 2));
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function constantTimeEqualHex(a: string, b: string): boolean {
  const normA = a.trim().toLowerCase();
  const normB = b.trim().toLowerCase();
  if (normA.length === 0 || normA.length !== normB.length) return false;
  let diff = 0;
  for (let i = 0; i < normA.length; i++) {
    diff |= normA.charCodeAt(i) ^ normB.charCodeAt(i);
  }
  return diff === 0;
}

async function derivePinHashHex(pin: string, saltHex: string, iterations: number): Promise<string> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    throw new Error('Secure Web Crypto API is unavailable in this browser.');
  }
  const encoder = new TextEncoder();
  const keyMaterial = await subtle.importKey('raw', encoder.encode(pin), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const saltBytes = hexToBytes(saltHex);
  const derivedBits = await subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBytes.buffer as ArrayBuffer,
      iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );
  return bytesToHex(new Uint8Array(derivedBits));
}

export async function hashAdminPin(
  pin: string
): Promise<{ hash: string; salt: string; iterations: number }> {
  if (!ADMIN_PIN_REGEX.test(pin)) {
    throw new Error('Please enter exactly 4 digits (0-9).');
  }
  const saltBytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(saltBytes);
  const salt = bytesToHex(saltBytes);
  const hash = await derivePinHashHex(pin, salt, ADMIN_PIN_ITERATIONS);
  return { hash, salt, iterations: ADMIN_PIN_ITERATIONS };
}

export async function verifyAdminPin(pin: string, config: AdminPinConfig): Promise<boolean> {
  if (!ADMIN_PIN_REGEX.test(pin) || !config?.hash || !config?.salt) {
    return false;
  }
  const iterations =
    typeof config.iterations === 'number' && config.iterations >= 50000
      ? config.iterations
      : ADMIN_PIN_ITERATIONS;
  const candidateHash = await derivePinHashHex(pin, config.salt, iterations);
  return constantTimeEqualHex(candidateHash, config.hash);
}

/**
 * Loads the current admin's OWN personal salted PIN hash from /adminPins/{uid}.
 * For the verified owner only, gracefully falls back to legacy /adminSecurity/pinHash
 * if they created a PIN before per-admin personal PINs were enabled.
 */
export async function getPersonalAdminPin(user: User): Promise<AdminPinConfig | null> {
  const personalPath = `adminPins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'adminPins', user.uid));
    if (snap.exists()) {
      const data = snap.data() as Record<string, unknown>;
      if (
        typeof data.hash === 'string' &&
        typeof data.salt === 'string' &&
        typeof data.iterations === 'number' &&
        data.algorithm === ADMIN_PIN_ALGORITHM
      ) {
        return {
          hash: data.hash,
          salt: data.salt,
          iterations: data.iterations,
          algorithm: ADMIN_PIN_ALGORITHM,
          updatedBy: typeof data.email === 'string' ? data.email : normalizeEmail(user.email),
          updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : '',
          source: 'personal',
        };
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, personalPath);
  }

  // Legacy fallback for owner only (never shared with invited admins)
  if (isOwnerAdminUser(user)) {
    const legacyPath = 'adminSecurity/pinHash';
    try {
      const legacySnap = await getDoc(doc(db, 'adminSecurity', 'pinHash'));
      if (legacySnap.exists()) {
        const data = legacySnap.data() as Partial<AdminPinConfig>;
        if (
          typeof data.hash === 'string' &&
          typeof data.salt === 'string' &&
          typeof data.iterations === 'number' &&
          data.algorithm === ADMIN_PIN_ALGORITHM
        ) {
          return {
            hash: data.hash,
            salt: data.salt,
            iterations: data.iterations,
            algorithm: ADMIN_PIN_ALGORITHM,
            updatedBy: data.updatedBy || normalizeEmail(user.email),
            updatedAt: data.updatedAt || '',
            source: 'legacy_owner',
          };
        }
      }
    } catch {
      // If legacy doc is absent or unreadable, prompt owner to create personal PIN.
    }
  }

  return null;
}

/**
 * Saves ONLY the signed-in admin's own personal 4-digit PIN (salted PBKDF2-SHA256 hash).
 */
export async function savePersonalAdminPin(newPin: string, user: User): Promise<AdminPinConfig> {
  if (!user?.uid || !user.email || !user.emailVerified) {
    throw new Error('Verified Google Sign-In is required to set your personal PIN.');
  }
  const { hash, salt, iterations } = await hashAdminPin(newPin);
  const email = normalizeEmail(user.email);
  const updatedAt = new Date().toISOString();
  const payload = {
    uid: user.uid,
    email,
    hash,
    salt,
    iterations,
    algorithm: ADMIN_PIN_ALGORITHM,
    updatedAt,
  };
  const path = `adminPins/${user.uid}`;
  try {
    await setDoc(doc(db, 'adminPins', user.uid), payload);
    return {
      hash,
      salt,
      iterations,
      algorithm: ADMIN_PIN_ALGORITHM,
      updatedBy: email,
      updatedAt,
      source: 'personal',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

/**
 * Owner-only action: deletes an invited admin's personal PIN doc so they must create
 * a fresh 4-digit PIN on their next visit (owner never views or picks their PIN).
 */
export async function resetInvitedAdminPin(targetUid: string, ownerUser: User): Promise<void> {
  if (!isOwnerAdminUser(ownerUser)) {
    throw new Error('Only the owner can reset an invited admin PIN.');
  }
  if (!targetUid || !/^[a-zA-Z0-9_-]+$/.test(targetUid)) {
    throw new Error('This invited admin has not created their personal PIN yet.');
  }
  const path = `adminPins/${targetUid}`;
  try {
    await deleteDoc(doc(db, 'adminPins', targetUid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/**
 * Marks an invited Gmail's access as accepted & flags ownerNotified=false so the owner
 * sees the alert inside the app (and optionally via email webhook if configured).
 */
export async function markInviteAccepted(user: User, isFirstAccept = true): Promise<void> {
  if (!user?.uid || !user.email || !user.emailVerified || isOwnerAdminUser(user)) return;
  const email = normalizeEmail(user.email);
  if (!isValidEmailFormat(email)) return;

  const now = new Date().toISOString();
  const path = `adminInvites/${email}`;
  try {
    const inviteRef = doc(db, 'adminInvites', email);
    const snap = await getDoc(inviteRef);
    if (!snap.exists()) return;
    const data = snap.data() as Partial<AdminInviteRecord>;
    const alreadyAccepted = data.status === 'accepted';

    if (alreadyAccepted && !isFirstAccept) {
      await updateDoc(inviteRef, {
        status: 'accepted',
        acceptedUid: user.uid,
        lastActiveAt: now,
      });
      return;
    }

    await updateDoc(inviteRef, {
      status: 'accepted',
      acceptedAt: data.acceptedAt || now,
      acceptedUid: user.uid,
      lastActiveAt: now,
      ownerNotified: false,
    });

    // Best-effort optional email notification via server webhook (if configured)
    if (!alreadyAccepted) {
      try {
        const idToken = await user.getIdToken();
        await fetch('/api/admin/invite-accepted-notify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({
            label: data.label || '',
            acceptedAt: now,
          }),
        });
      } catch {
        // Non-blocking: in-app notification is already saved in Firestore.
      }
    }
  } catch (err) {
    console.warn('Invite acceptance status update notice:', err);
  }
}

export async function listAdminInvites(): Promise<AdminInviteRecord[]> {
  const path = 'adminInvites';
  try {
    const snap = await getDocs(collection(db, path));
    return snap.docs
      .map((d) => {
        const data = d.data() as AdminInviteRecord;
        const status: 'pending' | 'accepted' = data.status === 'accepted' ? 'accepted' : 'pending';
        return {
          ...data,
          status,
        };
      })
      .sort((a, b) => (a.email || '').localeCompare(b.email || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function markInviteOwnerNotified(
  rawEmail: string,
  ownerUser: User
): Promise<void> {
  if (!isOwnerAdminUser(ownerUser)) return;
  const email = normalizeEmail(rawEmail);
  if (!isValidEmailFormat(email)) return;
  const path = `adminInvites/${email}`;
  try {
    await updateDoc(doc(db, 'adminInvites', email), {
      ownerNotified: true,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function addAdminInvite(
  rawEmail: string,
  label: string,
  ownerUser: User
): Promise<AdminInviteRecord> {
  if (!isOwnerAdminUser(ownerUser)) {
    throw new Error('Only the verified owner account can grant admin access.');
  }
  const email = normalizeEmail(rawEmail);
  if (!isValidEmailFormat(email)) {
    throw new Error('Please enter a valid Gmail or email address.');
  }
  if (email === OWNER_ADMIN_EMAIL) {
    throw new Error('Owner Gmail already has full access.');
  }
  const cleanLabel = label.trim().slice(0, 80);
  const record: AdminInviteRecord = {
    email,
    ...(cleanLabel ? { label: cleanLabel } : {}),
    addedBy: normalizeEmail(ownerUser.email),
    createdAt: new Date().toISOString(),
    status: 'pending',
    ownerNotified: true,
  };
  const path = `adminInvites/${email}`;
  try {
    await setDoc(doc(db, 'adminInvites', email), record);
    return record;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAdminInvite(rawEmail: string, ownerUser: User): Promise<void> {
  if (!isOwnerAdminUser(ownerUser)) {
    throw new Error('Only the verified owner account can revoke admin access.');
  }
  const email = normalizeEmail(rawEmail);
  if (!isValidEmailFormat(email)) {
    throw new Error('Invalid email address.');
  }
  const path = `adminInvites/${email}`;
  try {
    await deleteDoc(doc(db, 'adminInvites', email));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
