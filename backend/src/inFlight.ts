const inFlight = new Map<string, Promise<any>>();

export function getOrCreate(key: string, fn: () => Promise<any>) {
  if (!inFlight.has(key)) {
    inFlight.set(
      key,
      fn().finally(() => inFlight.delete(key))
    );
  }
  return inFlight.get(key)!;
}
