import * as SecureStore from 'expo-secure-store';

/** Key that holds the id of the update the user has already dismissed. */
const SEEN_KEY = 'billpay.seenUpdate';

/** The id of the last update the user dismissed, or null if none. */
export async function lastSeenUpdate(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(SEEN_KEY);
  } catch {
    return null;
  }
}

/** Records that the user has seen an update so the popup stays dismissed. */
export async function markUpdateSeen(id: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(SEEN_KEY, id);
  } catch {
    // Storage unavailable; the popup may show again on the next launch.
  }
}
