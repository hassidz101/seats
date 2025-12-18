export class LRUCache<T> {
  private cache = new Map<string, { value: T; expiry: number }>();
  hits = 0;
  misses = 0;

  constructor(private ttl: number) {}

  get(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry || Date.now() > entry.expiry) {
      this.misses++;
      this.cache.delete(key);
      return null;
    }

    // refresh LRU order
    this.cache.delete(key);
    this.cache.set(key, entry);

    this.hits++;
    return entry.value;
  }

  set(key: string, value: T) {
    this.cache.set(key, {
      value,
      expiry: Date.now() + this.ttl
    });
  }

  clear() {
    this.cache.clear();
  }

  cleanupExpired() {
    const now = Date.now();
    for (const [key, entry] of this.cache) {
      if (entry.expiry < now) {
        this.cache.delete(key);
      }
    }
  }

  size() {
    return this.cache.size;
  }
}
