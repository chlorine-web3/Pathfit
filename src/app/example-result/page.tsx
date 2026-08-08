import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import RoleCharacter from "@/components/RoleCharacter";

export default function ExampleResultPage() {
  return (
    <>
      <SiteNav active="example-result" />
      <main className="wrap page-wrap">
        <div className="readout" style={{ margin: 0 }}>
          <div className="role-row">
            <div>
              <div className="kicker">Example result</div>
              <h3>Finance / Accounting</h3>
              <p className="personality">
                Keeps the numbers honest down to the last cent.
              </p>
            </div>
            <RoleCharacter archetypeKey="finance-accounting" />
          </div>
          <p className="verdict">
            Careful, rule-following, and calm even when the books don&apos;t
            balance yet — matched from the accounting and financial-reporting
            language already in your headline and about section.
          </p>
          <div className="label" style={{ marginTop: 14 }}>
            Also worth considering
          </div>
          <ul className="terms-list">
            <li>Business Analyst</li>
            <li>Customer Support</li>
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
