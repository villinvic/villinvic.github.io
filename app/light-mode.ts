// True on devices or connections where moving visuals would cost more than they bring.
export function prefersStill() {
  const { connection, deviceMemory, hardwareConcurrency } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
    deviceMemory?: number;
  };
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    || Boolean(connection?.saveData)
    || /2g|3g/.test(connection?.effectiveType ?? '')
    || (deviceMemory ?? 8) <= 2
    || (hardwareConcurrency || 8) <= 2;
}
