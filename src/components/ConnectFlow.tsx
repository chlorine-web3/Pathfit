"use client";

// useDirectVanaConnect() drives the two-tab Data Portability flow: it opens a
// tab for the user to approve on Vana, polls for approval, then reads the
// approved data from the app's own backend routes (/api/vana/*). Once done,
// the result is handed off to the dedicated /result page instead of being
// rendered inline here.

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDirectVanaConnect } from "@opendatalabs/vana-sdk/react";
import { track } from "@vercel/analytics";
import { FIT_RESULT_KEY, analyzeFit, extractLinkedInProfile } from "@/lib/pathFit";

async function fetchJson(input: string, init?: RequestInit) {
  const res = await fetch(input, init);
  const body = await res.json();
  if (!res.ok) {
    throw new Error(body.error ?? `Request failed: ${res.status}`);
  }
  return body;
}

export default function ConnectFlow() {
  const router = useRouter();
  const connect = useDirectVanaConnect({
    createRequest: () => fetchJson("/api/vana/request", { method: "POST" }),
    getStatus: (requestId) =>
      fetchJson(`/api/vana/status?requestId=${encodeURIComponent(requestId)}`),
    readResult: (requestId) =>
      fetchJson(`/api/vana/data?requestId=${encodeURIComponent(requestId)}`),
  });

  const { state } = connect;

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

  const statusLabel: Record<typeof state.type, string> = {
    idle: "Idle",
    creating: "Creating request...",
    awaiting_approval: "Waiting for approval",
    reading: "Reading data...",
    done: "Redirecting...",
    error: "Error",
  };

  const isBusy =
    state.type === "creating" ||
    state.type === "awaiting_approval" ||
    state.type === "reading" ||
    state.type === "done";

  return (
    <div>
      <div className="field-row">
        <span className="label" style={{ marginBottom: 0 }}>Status</span>
        <span
          className={`mono ${state.type === "error" ? "status-error" : state.type === "awaiting_approval" ? "status-waiting" : "status-default"}`}
          style={{ textTransform: "uppercase", fontWeight: 700 }}
        >
          {statusLabel[state.type]}
        </span>
      </div>

      <hr className="divider-line-soft" />

      {state.type === "awaiting_approval" && state.popupBlocked && (
        <a
          href={state.request.approvalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{
            display: "inline-block",
            boxSizing: "border-box",
            fontSize: 13,
            textDecoration: "none",
            textAlign: "center",
            marginBottom: 16,
          }}
        >
          Open approval (popup blocked)
        </a>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => {
            track("connect_started");
            connect.start();
          }}
          disabled={isBusy}
          className="btn-primary"
        >
          {state.type === "creating" ? (
            <>
              <span className="spinner" /> Creating session...
            </>
          ) : state.type === "error" ? (
            "Retry"
          ) : (
            "Connect LinkedIn →"
          )}
        </button>

        <p className="footnote" style={{ margin: 0 }}>
          Saved on your own server.
          <br />
          Never stored by this app.
        </p>
      </div>

      {state.type === "error" && (
        <div className="card card-error" style={{ marginTop: 16 }}>
          <p className="text-error" style={{ margin: 0 }}>
            {state.error.message}
          </p>
        </div>
      )}
    </div>
  );
}
