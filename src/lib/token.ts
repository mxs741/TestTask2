const TOKEN_KEY = 'access_token';
const REFRESH_KEY = 'refresh_token';
const STORAGE_TYPE_KEY = 'auth_storage';

function getStorage(): Storage {
  const isPersistent = localStorage.getItem(STORAGE_TYPE_KEY) === 'persistent';
  return isPersistent ? localStorage : sessionStorage;
}

export const tokenStorage = {
  getAccessToken(): string | null {
    return getStorage().getItem(TOKEN_KEY);
  },

  getRefreshToken(): string | null {
    return getStorage().getItem(REFRESH_KEY);
  },

  setTokens(
    accessToken: string,
    refreshToken: string,
    remember: boolean,
  ): void {
    if (remember) {
      localStorage.setItem(STORAGE_TYPE_KEY, 'persistent');
    } else {
      localStorage.removeItem(STORAGE_TYPE_KEY);
    }

    const storage = getStorage();
    storage.setItem(TOKEN_KEY, accessToken);
    storage.setItem(REFRESH_KEY, refreshToken);
  },

  clear(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
    localStorage.removeItem(STORAGE_TYPE_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(REFRESH_KEY);
  },

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  },
};
