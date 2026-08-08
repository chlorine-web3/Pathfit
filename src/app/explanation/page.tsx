import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import JobBoardIcon from "@/components/JobBoardIcon";

export default function ExplanationPage() {
  return (
    <>
      <SiteNav active="explanation" />
      <main className="wrap page-wrap">
        <span className="kicker">Explanation</span>
        <div className="explanation-row">
          <p>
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
          <JobBoardIcon size={160} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
