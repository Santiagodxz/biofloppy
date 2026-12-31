/** Desordena sin tocar el original. La misma semilla da el mismo orden. */
export function barajar<T>(lista: readonly T[], semilla: string): T[] {
  let h = 2166136261;
  for (const c of semilla) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const r = [...lista];
  for (let i = r.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9;
    const j = Math.abs(h ^ (h >>> 13)) % (i + 1);
    [r[i], r[j]] = [r[j] as T, r[i] as T];
  }
  return r;
}
