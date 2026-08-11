import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import ConnectFlow from "@/components/ConnectFlow";
import Reveal from "@/components/Reveal";
import RevealWords from "@/components/RevealWords";

export default function ConnectPage() {
  return (
    <>
      <SiteNav />
      <main className="wrap page-wrap">
        <div className="close-section" style={{ border: "none", padding: 0 }}>
          <h2>
            <RevealWords text="Connect once, and read the result." />
          </h2>
          <Reveal as="div" delayMs={150}>
            <p className="sub">
              One button, one profile, about a minute. If the read tells you
              your profile doesn&apos;t match the role you want, that&apos;s
              worth knowing now.
            </p>
          </Reveal>
          <Reveal as="div" delayMs={280}>
            <div className="connect-box">
              <ConnectFlow />
            </div>
          </Reveal>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
