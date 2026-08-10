"use client";

// Holds the connect flow's state at the app root (via ConnectProvider in
// layout.tsx) instead of inside the /connect page, so clicking "Connect" in
// the nav can kick off the captcha + Vana request immediately — in the same
// click gesture, so the approval popup isn't treated as a blocked auto-open
// — and the in-progress status survives the navigation to /connect.

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useDirectVanaConnect } from "@opendatalabs/vana-sdk/react";
import { track } from "@vercel/analytics";
import type { AltchaWidgetElement } from "@/types/altcha-widget";
import { FIT_RESULT_KEY, analyzeFit, extractLinkedInProfile } from "@/lib/pathFit";

async function fetchJson(input: string, init?: RequestInit) {
  const res = await fetch(input, init);
  const body = await res.json();
  if (!res.ok) {
    throw new Error(body.error ?? `Request failed: ${res.status}`);
  }
  return body;
}

type ConnectState = ReturnType<typeof useDirectVanaConnect>["state"];

interface ConnectContextValue {
  state: ConnectState;
  verifying: boolean;
  captchaError: string | null;
  isBusy: boolean;
  startConnect: () => void;
}

const ConnectContext = createContext<ConnectContextValue | null>(null);

export function ConnectProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const widgetRef = useRef<AltchaWidgetElement | null>(null);
  const altchaPayloadRef = useRef<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // "altcha" has no `sideEffects` field in its package.json, so a bare
    // `import "altcha"` can get tree-shaken away as a "dead" import — it was
    // fine when this lived directly on the /connect page, but broke once
    // this file moved to the app root. A dynamic import can't be
    // tree-shaken, so it's guaranteed to actually register the custom
    // element before the widget JSX below is allowed to render.
    let cancelled = false;
    import("altcha").then(() => {
      if (!cancelled) setMounted(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const connect = useDirectVanaConnect({
    createRequest: () =>
      fetchJson("/api/vana/request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ altcha: altchaPayloadRef.current }),
      }),
    getStatus: (requestId) =>
      fetchJson(`/api/vana/status?requestId=${encodeURIComponent(requestId)}`),
    readResult: (requestId) =>
      fetchJson(`/api/vana/data?requestId=${encodeURIComponent(requestId)}`),
  });

  const { state } = connect;

  const isBusy =
    state.type === "creating" ||
    state.type === "awaiting_approval" ||
    state.type === "reading" ||
    state.type === "done";

  async function startConnect() {
    if (isBusy || verifying) return;
    setCaptchaError(null);
    setVerifying(true);
    try {
      const result = await widgetRef.current?.verify();
      if (!result?.payload) {
        setCaptchaError("Captcha verification failed. Please try again.");
        return;
      }
      altchaPayloadRef.current = result.payload;
      track("connect_started");
      connect.start();
    } catch {
      setCaptchaError("Captcha verification failed. Please try again.");
    } finally {
      setVerifying(false);
    }
  }

  useEffect(() => {
    if (state.type !== "done") return;
    const profile = extractLinkedInProfile(state.result.data);
    const analysis = analyzeFit(profile);
    sessionStorage.setItem(FIT_RESULT_KEY, JSON.stringify({ analysis, analyzedAt: Date.now() }));
    // Anonymous, aggregate-only: an event name and the matched role, no
    // identifying info about the person or their profile content.
    track("connect_completed", { role: analysis.character.role });
    router.push("/result");
  }, [state, router]);

  return (
    <ConnectContext.Provider value={{ state, verifying, captchaError, isBusy, startConnect }}>
      {mounted && (
        <altcha-widget
          ref={widgetRef}
          challenge="/api/altcha/challenge"
          auto="off"
          display="invisible"
          style={{ display: "none" }}
        />
      )}
      {children}
    </ConnectContext.Provider>
  );
}

export function useConnect() {
  const ctx = useContext(ConnectContext);
  if (!ctx) throw new Error("useConnect must be used within ConnectProvider");
  return ctx;
}
