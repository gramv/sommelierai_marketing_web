interface DemoStore {
  storeId: string;
  storeName: string;
  businessType: 'restaurant' | 'liquor';
  sessionToken: string;
  refreshToken: string;
  expiresAt: number;
  kitchenPin?: string; // For restaurant KDS
}

// Cache demo stores in memory (with TTL)
const demoStoreCache = new Map<string, DemoStore>();

const HEROKU_APP_URL = process.env.HEROKU_APP_URL || 'https://ordermanagement-3c6ea581a513.herokuapp.com';

export async function getDemoStore(type: 'restaurant' | 'liquor'): Promise<DemoStore> {
  // Check cache first
  const cached = demoStoreCache.get(type);
  if (cached && cached.expiresAt > Date.now()) {
    return cached;
  }

  // Authenticate with demo account
  const credentials = type === 'restaurant' 
    ? { email: 'gvemula@mail.yu.edu', password: 'Gouthi321@' }
    : { email: 'goutamramv@gmail.com', password: 'Gouthi321@' };

  try {
    const loginRes = await fetch(`${HEROKU_APP_URL}/api/admin/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    const loginData = await loginRes.json();
    if (!loginRes.ok) {
      throw new Error(loginData.error || 'Demo auth failed');
    }

    // Get store ID from stores array
    const stores = loginData.stores || [];
    if (stores.length === 0) {
      throw new Error('No stores found for demo account');
    }

    const store = stores[0]; // Use first store
    const expiresIn = loginData.session.expires_in || 3600;
    
    // For restaurant, fetch kitchen PIN
    let kitchenPin: string | undefined;
    if (type === 'restaurant') {
      try {
        const storeRes = await fetch(`${HEROKU_APP_URL}/api/stores/${store.id}`);
        if (storeRes.ok) {
          const storeData = await storeRes.json();
          kitchenPin = storeData.store?.kitchen_display_pin;
        }
      } catch (err) {
        console.warn('[Demo Auth] Failed to fetch kitchen PIN:', err);
        // Continue without PIN - KDS will handle error
      }
    }

    const demoStore: DemoStore = {
      storeId: store.id,
      storeName: store.name,
      businessType: type,
      sessionToken: loginData.session.access_token,
      refreshToken: loginData.session.refresh_token,
      expiresAt: Date.now() + (expiresIn * 1000),
      kitchenPin,
    };

    demoStoreCache.set(type, demoStore);
    return demoStore;
  } catch (error) {
    console.error('[Demo Auth] Error:', error);
    throw new Error(`Failed to authenticate demo account: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}


