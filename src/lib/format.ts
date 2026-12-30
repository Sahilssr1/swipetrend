export const inr = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
export const num = (n: number, d = 0) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: d }).format(n);
export const tons = (t: number) => `${t} ton`;
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
