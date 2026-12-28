import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  initializeFirestore,
  getFirestore,
  doc,
  getDocFromServer,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  UserAccount,
  UserProfileData,
  UserRegistrationRecord,
  FavoriteRecord,
  LearningProgressRecord,
  WatchHistoryRecord,
} from '../types';

// Initialize Firebase App
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// CRITICAL: The app will break without specifying the firestoreDatabaseId
const firestoreDatabaseId =
  (firebaseConfig as any).firestoreDatabaseId ||
  'ai-studio-entertheworldofl-94a7d0a1-b800-40fb-bb96-0aedd26257d9';

// Lightweight Firestore connection optimized for proxied/iframe browsers
export const db = (() => {
  try {
    return initializeFirestore(
      app,
      { experimentalAutoDetectLongPolling: true },
      firestoreDatabaseId
    );
  } catch {
    return getFirestore(app, firestoreDatabaseId);
  }
})();
export const auth = getAuth(app);

// -----------------------------------------------------------------------------
// Hardened Firestore Error Handling (as specified by skill)
// -----------------------------------------------------------------------------
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const currentUser = auth.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid,
      email: currentUser?.email,
      emailVerified: currentUser?.emailVerified,
      isAnonymous: currentUser?.isAnonymous,
      tenantId: currentUser?.tenantId,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// -----------------------------------------------------------------------------
// Boot Connection Test (as specified by skill)
// -----------------------------------------------------------------------------
export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error: any) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Please check your Firebase configuration.');
      return false;
    }
    // Permission denied or document not found still proves active connection to Firestore!
    return true;
  }
}

// Connection test is invoked on demand (e.g. Admin diagnostics) to avoid eager boot streams.

// -----------------------------------------------------------------------------
// Authentication Services
// -----------------------------------------------------------------------------
export async function loginWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  await syncUserProfile(result.user);
  return result.user;
}

export async function loginWithEmail(email: string, pass: string): Promise<User> {
  const result = await signInWithEmailAndPassword(auth, email, pass);
  await syncUserProfile(result.user);
  return result.user;
}

export async function registerWithEmail(
  email: string,
  pass: string,
  name: string
): Promise<User> {
  const result = await createUserWithEmailAndPassword(auth, email, pass);
  await syncUserProfile(result.user, name);
  return result.user;
}

export interface ManualSignupInput {
  firstName: string;
  surname: string;
  email: string;
  contactNumber: string;
  password: string;
}

export async function registerManualAccount(
  input: ManualSignupInput
): Promise<{ user: User; sheetSynced: boolean }> {
  const firstName = input.firstName.trim();
  const surname = input.surname.trim();
  const email = input.email.trim().toLowerCase();
  const contactNumber = input.contactNumber.trim();
  const fullName = `${firstName} ${surname}`.trim();
  const createdAt = new Date().toISOString();

  // Password is handled solely by Firebase Auth (hashed & salted). Never stored in Firestore or Sheets!
  const result = await createUserWithEmailAndPassword(auth, email, input.password);
  const user = result.user;

  try {
    await updateProfile(user, { displayName: fullName });
  } catch {
    // Non-fatal if displayName update fails
  }

  // Write core account record (role strictly 'user' for manual signups)
  const userRef = doc(db, 'users', user.uid);
  const newAccount: UserAccount = {
    uid: user.uid,
    email,
    displayName: fullName,
    firstName,
    surname,
    contactNumber,
    authMethod: 'manual_email',
    photoURL: '',
    role: 'user',
    xp: 120,
    streak: 1,
    createdAt,
  };
  await setDoc(userRef, newAccount);

  // Write profile record
  const profileRef = doc(db, 'profiles', user.uid);
  const newProfile: UserProfileData = {
    uid: user.uid,
    displayName: fullName,
    bio: 'Explorer of Light & Laughter',
    avatar: '',
    preferredLanguage: 'both',
    ageGroup: 'all',
    badges: ['badge-welcome'],
    updatedAt: createdAt,
  };
  await setDoc(profileRef, newProfile);

  // Write PII-isolated registration record (readable only by owner & verified admin)
  const regRef = doc(db, 'userRegistrations', user.uid);
  const registrationRecord: UserRegistrationRecord = {
    uid: user.uid,
    firstName,
    surname,
    fullName,
    email,
    contactNumber,
    authMethod: 'manual_email',
    role: 'user',
    sheetSynced: false,
    createdAt,
  };
  await setDoc(regRef, registrationRecord);

  // Best-effort server-side Google Sheet webhook forward (requires backend server + env vars)
  let sheetSynced = false;
  try {
    const idToken = await user.getIdToken();
    const res = await fetch('/api/users/sheet-sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({
        firstName,
        surname,
        email,
        contactNumber,
        createdAt,
      }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const payload = await res.json();
      sheetSynced = Boolean(payload?.synced);
    }
  } catch {
    // Non-blocking: Firestore record is already safely saved
  }

  return { user, sheetSynced };
}

export async function sendPasswordReset(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email.trim().toLowerCase());
}

export async function getCurrentUserIdToken(): Promise<string | null> {
  const user = auth.currentUser;
  if (!user) return null;
  try {
    return await user.getIdToken();
  } catch {
    return null;
  }
}

export async function getAllUserRegistrationsForAdmin(): Promise<UserRegistrationRecord[]> {
  const path = 'userRegistrations';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as UserRegistrationRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

export function subscribeToAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, (user) => {
    callback(user);
  });
}

// -----------------------------------------------------------------------------
// Firestore User & Profile Synchronization
// -----------------------------------------------------------------------------
export async function syncUserProfile(user: User, customName?: string) {
  const userRef = doc(db, 'users', user.uid);
  const profileRef = doc(db, 'profiles', user.uid);

  const displayName = customName || user.displayName || user.email?.split('@')[0] || 'Learner';

  try {
    const existing = await getDoc(userRef);
    if (!existing.exists()) {
      const isVerifiedAdmin =
        user.email?.toLowerCase() === 'deluxeholidaysfromlahore@gmail.com' &&
        user.emailVerified === true;
      const newAccount: UserAccount = {
        uid: user.uid,
        email: user.email || '',
        displayName,
        photoURL: user.photoURL || '',
        role: isVerifiedAdmin ? 'admin' : 'user',
        xp: 120,
        streak: 1,
        createdAt: new Date().toISOString(),
      };
      await setDoc(userRef, newAccount);
    }

    const existingProfile = await getDoc(profileRef);
    if (!existingProfile.exists()) {
      const newProfile: UserProfileData = {
        uid: user.uid,
        displayName,
        bio: 'Explorer of Light & Laughter',
        avatar: user.photoURL || '',
        preferredLanguage: 'both',
        ageGroup: 'all',
        badges: ['badge-welcome'],
        updatedAt: new Date().toISOString(),
      };
      await setDoc(profileRef, newProfile);
    }
  } catch (err) {
    console.warn('User profile sync notice:', err);
  }
}

// -----------------------------------------------------------------------------
// Favorites Service
// -----------------------------------------------------------------------------
export async function getFavorites(userId: string): Promise<FavoriteRecord[]> {
  const path = 'favorites';
  try {
    const q = query(collection(db, path), where('userId', '==', userId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => d.data() as FavoriteRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function sanitizeDocId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
}

export async function addFavorite(
  userId: string,
  contentId: string,
  contentType: string,
  title: string
): Promise<void> {
  const id = sanitizeDocId(`${userId}_${contentId}`);
  const path = `favorites/${id}`;
  try {
    const record: FavoriteRecord = {
      id,
      userId,
      contentId,
      contentType,
      title,
      createdAt: new Date().toISOString(),
    };
    await setDoc(doc(db, 'favorites', id), record);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeFavorite(userId: string, contentId: string): Promise<void> {
  const id = sanitizeDocId(`${userId}_${contentId}`);
  const path = `favorites/${id}`;
  try {
    await deleteDoc(doc(db, 'favorites', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// -----------------------------------------------------------------------------
// Learning Progress Service
// -----------------------------------------------------------------------------
export async function saveProgress(
  userId: string,
  moduleType: string,
  moduleId: string,
  score: number = 0,
  xpEarned: number = 0,
  scrollProgress: number = 0
): Promise<void> {
  const id = sanitizeDocId(`${userId}_${moduleType}_${moduleId}`);
  const path = `progress/${id}`;
  try {
    const record: LearningProgressRecord = {
      id,
      userId,
      moduleType,
      moduleId,
      score,
      xpEarned,
      completed: true,
      scrollProgress,
      updatedAt: new Date().toISOString(),
    };
    await setDoc(doc(db, 'progress', id), record, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// -----------------------------------------------------------------------------
// Watch History Service
// -----------------------------------------------------------------------------
export async function logWatchHistory(
  userId: string,
  videoId: string,
  title: string,
  watchedSeconds: number = 0,
  completed: boolean = false
): Promise<void> {
  const id = sanitizeDocId(`${userId}_${videoId}`);
  const path = `watchHistory/${id}`;
  try {
    const record: WatchHistoryRecord = {
      id,
      userId,
      videoId,
      title,
      watchedSeconds,
      completed,
      updatedAt: new Date().toISOString(),
    };
    await setDoc(doc(db, 'watchHistory', id), record, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// -----------------------------------------------------------------------------
// Learning History & Streaks Service
// -----------------------------------------------------------------------------
export async function logLearningHistory(
  userId: string,
  itemId: string,
  title: string
): Promise<void> {
  const id = sanitizeDocId(`${userId}_${itemId}`);
  const path = `learningHistory/${id}`;
  try {
    await setDoc(
      doc(db, 'learningHistory', id),
      {
        id,
        userId,
        itemId,
        title,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateStreakRecord(
  userId: string,
  streakCount: number
): Promise<void> {
  const id = `streak_${userId}`;
  const path = `streaks/${id}`;
  try {
    await setDoc(
      doc(db, 'streaks', id),
      {
        id,
        userId,
        value: streakCount,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// -----------------------------------------------------------------------------
// Kids Mode & Parental Controls Service
// -----------------------------------------------------------------------------
export async function getParentControls(parentId: string) {
  const id = `controls_${parentId}`;
  const path = `parentControls/${id}`;
  try {
    const snap = await getDoc(doc(db, 'parentControls', id));
    return snap.exists() ? snap.data() : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveParentControls(
  parentId: string,
  dailyScreenTimeLimit: number,
  pinCode?: string
): Promise<void> {
  const id = `controls_${parentId}`;
  const path = `parentControls/${id}`;
  try {
    await setDoc(
      doc(db, 'parentControls', id),
      {
        id,
        parentId,
        dailyScreenTimeLimit,
        pinCode: pinCode || '',
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// -----------------------------------------------------------------------------
// Admin Settings Service
// -----------------------------------------------------------------------------
export async function getAdminSettings(): Promise<Record<string, string>> {
  const path = 'adminSettings';
  try {
    const snap = await getDocs(collection(db, path));
    const result: Record<string, string> = {};
    snap.docs.forEach((d) => {
      const data = d.data();
      if (data.key && data.value) {
        result[data.key] = data.value;
      }
    });
    return result;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

