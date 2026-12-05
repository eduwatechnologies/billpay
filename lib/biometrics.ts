import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';

/** Key that holds the account whose device session is unlocked by biometrics. */
const SESSION_KEY = 'billpay.bioSession';

/** True when the device has biometric hardware and the user has enrolled at least one. */
export async function biometricReady(): Promise<boolean> {
  try {
    const hardware = await LocalAuthentication.hasHardwareAsync();
    return hardware && (await LocalAuthentication.isEnrolledAsync());
  } catch {
    return false;
  }
}

/** The remembered account, or null when biometric login has not been enabled. */
export async function rememberedAccount(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(SESSION_KEY);
  } catch {
    return null;
  }
}

/** Stores the account so biometrics can unlock the device session next time. */
export async function rememberAccount(account: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(SESSION_KEY, account);
  } catch {
    // Secure storage is unavailable (e.g. web); biometric login stays off.
  }
}

/** Clears the stored session, e.g. on logout, so biometrics no longer unlocks it. */
export async function forgetAccount(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(SESSION_KEY);
  } catch {
    // Nothing stored to clear.
  }
}
