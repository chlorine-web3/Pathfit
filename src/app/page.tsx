import ConnectFlow from "@/components/ConnectFlow";

export default function Home() {
  return (
    <main style={{ maxWidth: 640, padding: "64px 24px", margin: "0 auto" }}>
      <div className="badge">PathFIt</div>
      <h1
        className="headline"
        style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
      >
        How well do you fit your next role?
      </h1>

      <p style={{ fontSize: 17, color: "#55534d", marginBottom: 36, lineHeight: 1.7 }}>
        Connect your LinkedIn profile and experience to get an honest read on
        which roles actually match your background — not just keyword
        matching, but recommendations grounded in what you've actually done.
        You stay in full control, and you can disconnect at any time.
      </p>

      <div style={{ maxWidth: 420 }}>
        <ConnectFlow />
      </div>

      <p className="footnote">
        Your profile is saved on your own personal server, not stored by this app.
      </p>
    </main>
  );
}
