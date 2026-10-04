const TOKEN_STORAGE_KEY = "food-order-platform.access-token";

export const tokenStorage = {
  get(): string | null {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
  },
  set(token: string): void {
    window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  },
  clear(): void {
    window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  },
};
