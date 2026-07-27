"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { PublicMessage } from "@/lib/types";

const PAGE_SIZE = 12;
const POLL_INTERVAL_MS = 8000;

interface MessagesResponse {
  items: PublicMessage[];
  total: number;
  hasMore: boolean;
}

/**
 * Sumber data dinding ucapan.
 *
 * - Kalau kredensial Supabase tersedia -> pakai Supabase Realtime, jadi ucapan
 *   dari tamu lain langsung muncul tanpa refresh.
 * - Kalau tidak -> fallback polling tiap 8 detik, supaya perilakunya tetap
 *   "hidup" walau project baru di-clone tanpa setup apa pun.
 */
export function useMessages() {
  const [items, setItems] = useState<PublicMessage[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [live, setLive] = useState(false);

  const pageRef = useRef(1);
  pageRef.current = page;

  const load = useCallback(async (targetPage: number, replace: boolean) => {
    try {
      const response = await fetch(`/api/messages?page=${targetPage}&limit=${PAGE_SIZE}`, {
        cache: "no-store",
      });
      if (!response.ok) return;
      const data = (await response.json()) as MessagesResponse;

      setTotal(data.total);
      setHasMore(data.hasMore);
      setItems((previous) => {
        if (replace) return data.items;
        const seen = new Set(previous.map((item) => item.id));
        return [...previous, ...data.items.filter((item) => !seen.has(item.id))];
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const refresh = useCallback(() => {
    // Muat ulang semua halaman yang sedang tampil supaya urutannya tetap benar.
    void (async () => {
      const response = await fetch(`/api/messages?page=1&limit=${PAGE_SIZE * pageRef.current}`, {
        cache: "no-store",
      });
      if (!response.ok) return;
      const data = (await response.json()) as MessagesResponse;
      setItems(data.items);
      setTotal(data.total);
      setHasMore(data.hasMore);
    })();
  }, []);

  useEffect(() => {
    void load(1, true);
  }, [load]);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    // --- Mode fallback: polling ---------------------------------------------
    if (!url || !key) {
      const timer = window.setInterval(refresh, POLL_INTERVAL_MS);
      return () => window.clearInterval(timer);
    }

    // --- Mode realtime: Supabase --------------------------------------------
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      try {
        const { createClient } = await import("@supabase/supabase-js");
        if (cancelled) return;

        const client = createClient(url, key, { auth: { persistSession: false } });
        const channel = client
          .channel("guestbook-messages")
          .on("postgres_changes", { event: "*", schema: "public", table: "Message" }, () =>
            refresh(),
          )
          .subscribe((status) => {
            if (status === "SUBSCRIBED") setLive(true);
          });

        cleanup = () => {
          setLive(false);
          void client.removeChannel(channel);
        };
      } catch (error) {
        console.warn("[useMessages] Supabase Realtime gagal, memakai polling.", error);
        const timer = window.setInterval(refresh, POLL_INTERVAL_MS);
        cleanup = () => window.clearInterval(timer);
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [refresh]);

  const loadMore = useCallback(() => {
    const next = pageRef.current + 1;
    setPage(next);
    void load(next, false);
  }, [load]);

  /** Tampilkan ucapan sendiri seketika tanpa menunggu round-trip berikutnya. */
  const prepend = useCallback((message: PublicMessage) => {
    setItems((previous) =>
      previous.some((item) => item.id === message.id) ? previous : [message, ...previous],
    );
    setTotal((value) => value + 1);
  }, []);

  return { items, total, hasMore, loading, live, loadMore, prepend, refresh };
}
