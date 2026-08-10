import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

export default function ExplanationPage() {
  return (
    <>
      <SiteNav active="explanation" />
      <main className="wrap page-wrap">
        <span className="kicker">Explanation</span>
        <div className="explanation-row">
          <div className="explanation-photo">
            <Image
              src="/images/explanation-photo.jpg"
              alt=""
              fill
              sizes="(max-width: 720px) 100vw, 260px"
              style={{ objectFit: "cover" }}
            />
          </div>
          <p className="explanation-text">
            Pathfit connects to your LinkedIn profile through Vana Connect and
            reads two things: your headline, and your about section. That text
            is compared against the language real job postings use for a set
            of common roles, and you get back whichever role your profile
            currently matches best — along with a couple of others worth
            considering. That is the entire mechanism. There is no résumé
            parsing, no interview simulation, no AI writing a story about your
            career. It is a keyword-grounded comparison between what your
            profile says and what a role actually asks for, and it tells you
            the result plainly, whether that result is flattering or not.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
