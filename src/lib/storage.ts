export const readStorage = <T extends string>(key: string, fallback: T, allowed: readonly T[]): T => {
  const value = localStorage.getItem(key);
  return value && allowed.includes(value as T) ? (value as T) : fallback;
};

export const writeStorage = (key: string, value: string): void => {
  localStorage.setItem(key, value);
};
