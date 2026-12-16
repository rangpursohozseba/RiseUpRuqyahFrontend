interface CacheItem<T> {
  data: T;
  expiresAt: number | null;
}

type CacheBucket<T> = Record<string, CacheItem<T>>;

const store: Record<string, CacheBucket<unknown>> = {};

export function initCache<T>(cacheKey: string, defaultTtlMs?: number) {
  if (!store[cacheKey]) {
    store[cacheKey] = {};
  }

  const resolveExpiry = (ttlMs?: number): number | null => {
    const ttl = ttlMs !== undefined ? ttlMs : defaultTtlMs;
    return ttl !== undefined && ttl > 0 ? Date.now() + ttl : null;
  };

  const getBucket = (): CacheBucket<T> => {
    if (!store[cacheKey]) {
      store[cacheKey] = {};
    }
    return store[cacheKey] as CacheBucket<T>;
  };

  const isExpired = (entry: CacheItem<T>): boolean =>
    entry.expiresAt !== null && Date.now() > entry.expiresAt;

  return {
    set(key: string, item: T, ttlMs?: number): T {
      getBucket()[key] = {
        data: item,
        expiresAt: resolveExpiry(ttlMs),
      };
      return item;
    },

    setMany(entries: Record<string, T>, ttlMs?: number): void {
      const bucket = getBucket();
      const expiresAt = resolveExpiry(ttlMs);
      for (const [key, item] of Object.entries(entries)) {
        bucket[key] = { data: item, expiresAt };
      }
    },

    get(key: string): T | undefined {
      const bucket = getBucket();
      const entry = bucket[key];
      if (!entry) return undefined;

      if (isExpired(entry)) {
        delete bucket[key];
        return undefined;
      }

      return entry.data;
    },

    getAll(): T[] {
      const bucket = getBucket();
      const valid: T[] = [];

      for (const [key, entry] of Object.entries(bucket)) {
        if (isExpired(entry)) {
          delete bucket[key];
        } else {
          valid.push(entry.data);
        }
      }

      return valid;
    },

    has(key: string): boolean {
      return this.get(key) !== undefined;
    },

    remove(key: string): void {
      delete getBucket()[key];
    },

    clear(): void {
      store[cacheKey] = {};
    },
  };
}
