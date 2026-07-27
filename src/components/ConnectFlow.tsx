"use client";

// useDirectVanaConnect() drives the two-tab Data Portability flow: it opens a
// tab for the user to approve on Vana, polls for approval, then reads the
// approved data from the app's own backend routes (/api/vana/*). Once done,
// the result is handed off to the dedicated /result page instead of being
// rendered inline here.

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDirectVanaConnect } from "@opendatalabs/vana-sdk/react";
import {
  FIT_RESULT_KEY,
  analyzeFit,
  extractLinkedInExperiences,
  extractLinkedInProfile,
} from "@/lib/pathFit";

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
    const experiences = extractLinkedInExperiences(state.result.data);
    const analysis = analyzeFit(profile, experiences);
    sessionStorage.setItem(
      FIT_RESULT_KEY,
      JSON.stringify({ analysis, raw: state.result }),
    );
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

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <div style={{ marginBottom: 16 }}>
          <div className="field-row">
            <span className="label">Status</span>
            <span
              className={`mono ${state.type === "error" ? "status-error" : state.type === "awaiting_approval" ? "status-waiting" : "status-default"}`}
            >
              {statusLabel[state.type]}
            </span>
          </div>
        </div>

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
              width: "100%",
              marginBottom: 12,
            }}
          >
            Open approval (popup blocked)
          </a>
        )}

        <button
          type="button"
          onClick={() => connect.start()}
          disabled={
            state.type === "creating" ||
            state.type === "awaiting_approval" ||
            state.type === "reading" ||
            state.type === "done"
          }
          className="btn-primary"
          style={{ width: "100%" }}
        >
          {state.type === "creating" ? (
            <>
              <span className="spinner" /> Creating session...
            </>
          ) : state.type === "error" ? (
            "Retry"
          ) : (
            "Connect LinkedIn"
          )}
        </button>
      </div>

      {state.type === "error" && (
        <div className="card card-error">
          <p className="text-error" style={{ margin: 0 }}>
            {state.error.message}
          </p>
        </div>
      )}
    </div>
  );
}
