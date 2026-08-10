"use client";

import { useConnect } from "@/context/ConnectContext";

const STATUS_LABEL: Record<string, string> = {
  idle: "Idle",
  creating: "Creating request...",
  awaiting_approval: "Waiting for approval",
  reading: "Reading data...",
  done: "Redirecting...",
  error: "Error",
};

export default function ConnectFlow() {
  const { state, verifying, captchaError, isBusy, startConnect } = useConnect();

  return (
    <div>
      <div className="field-row">
        <span className="label" style={{ marginBottom: 0 }}>Status</span>
        <span
          className={`mono ${state.type === "error" ? "status-error" : state.type === "awaiting_approval" ? "status-waiting" : "status-default"}`}
          style={{ textTransform: "uppercase", fontWeight: 700 }}
        >
          {STATUS_LABEL[state.type]}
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
          onClick={startConnect}
          disabled={isBusy || verifying}
          className="btn-primary"
        >
          {verifying ? (
            <>
              <span className="spinner" /> Verifying...
            </>
          ) : state.type === "creating" ? (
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

      {captchaError && (
        <div className="card card-error" style={{ marginTop: 16 }}>
          <p className="text-error" style={{ margin: 0 }}>
            {captchaError}
          </p>
        </div>
      )}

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
