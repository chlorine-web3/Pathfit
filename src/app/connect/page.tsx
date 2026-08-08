import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import ConnectFlow from "@/components/ConnectFlow";

export default function ConnectPage() {
  return (
    <>
      <SiteNav active="connect" />
      <main className="wrap page-wrap">
        <div className="close-section" style={{ border: "none", padding: 0 }}>
          <h2>Connect once, and read the result.</h2>
          <p className="sub">
            One button, one profile, about a minute. If the read tells you
            your profile doesn&apos;t match the role you want, that&apos;s
            worth knowing now.
          </p>
          <div className="connect-box">
            <ConnectFlow />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
