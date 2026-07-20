export const readStorage = (key, fallback, allowed) => {
    const value = localStorage.getItem(key);
    return value && allowed.includes(value) ? value : fallback;
};
export const writeStorage = (key, value) => {
    localStorage.setItem(key, value);
};
