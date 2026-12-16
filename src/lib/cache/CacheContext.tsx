"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface CacheItem<T> {
  data: T;
  expiresAt: number | null;
}

type CacheStore = Record<string, Record<string, CacheItem<unknown>>>;

interface CacheContextValue {
  store: CacheStore;
  setItem: <T>(namespace: string, key: string, data: T, ttlMs?: number) => T;
  setMany: <T>(namespace: string, entries: Record<string, T>, ttlMs?: number) => void;
  removeItem: (namespace: string, key: string) => void;
  clearNamespace: (namespace: string) => void;
}

const CacheContext = createContext<CacheContextValue | null>(null);

export function CacheProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<CacheStore>({});

  const setItem = useCallback(
    <T,>(namespace: string, key: string, data: T, ttlMs = 5 * 60 * 1000): T => {
      const expiresAt = ttlMs > 0 ? Date.now() + ttlMs : null;

      setStore((prev) => ({
        ...prev,
        [namespace]: {
          ...prev[namespace],
          [key]: { data, expiresAt },
        },
      }));

      return data;
    },
    []
  );

  const setMany = useCallback(
    <T,>(namespace: string, entries: Record<string, T>, ttlMs = 5 * 60 * 1000) => {
      const expiresAt = ttlMs > 0 ? Date.now() + ttlMs : null;

      setStore((prev) => {
        const nextBucket = { ...prev[namespace] };
        for (const [key, data] of Object.entries(entries)) {
          nextBucket[key] = { data, expiresAt };
        }
        return {
          ...prev,
          [namespace]: nextBucket,
        };
      });
    },
    []
  );

  const removeItem = useCallback((namespace: string, key: string) => {
    setStore((prev) => {
      const bucket = prev[namespace];
      if (!bucket || !(key in bucket)) return prev;

      const { [key]: _, ...rest } = bucket;
      return {
        ...prev,
        [namespace]: rest,
      };
    });
  }, []);

  const clearNamespace = useCallback((namespace: string) => {
    setStore((prev) => ({
      ...prev,
      [namespace]: {},
    }));
  }, []);

  return (
    <CacheContext.Provider value={{ store, setItem, setMany, removeItem, clearNamespace }}>
      {children}
    </CacheContext.Provider>
  );
}

export function useCache<T>(namespace: string, defaultTtlMs = 5 * 60 * 1000) {
  const ctx = useContext(CacheContext);
  if (!ctx) {
    throw new Error("useCache must be used inside <CacheProvider>");
  }

  const bucket = (ctx.store[namespace] ?? {}) as Record<string, CacheItem<T>>;

  const get = useCallback(
    (key: string): T | undefined => {
      const entry = bucket[key];
      if (!entry) return undefined;
      if (entry.expiresAt !== null && Date.now() > entry.expiresAt) {
        return undefined;
      }
      return entry.data;
    },
    [bucket]
  );

  const set = useCallback(
    (key: string, data: T, ttlMs = defaultTtlMs): T => ctx.setItem(namespace, key, data, ttlMs),
    [ctx, namespace, defaultTtlMs]
  );

  const setMany = useCallback(
    (entries: Record<string, T>, ttlMs = defaultTtlMs) => ctx.setMany(namespace, entries, ttlMs),
    [ctx, namespace, defaultTtlMs]
  );

  const remove = useCallback((key: string) => ctx.removeItem(namespace, key), [ctx, namespace]);

  const clear = useCallback(() => ctx.clearNamespace(namespace), [ctx, namespace]);

  return {
    records: bucket,
    get,
    set,
    setMany,
    remove,
    clear,
  };
}
