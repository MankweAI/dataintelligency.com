import { CaptureViewer } from "@/components/CaptureViewer";
import { InquiryForm } from "@/components/InquiryForm";

const DELIVERABLE_ITEMS = [
  {
    num: "01 · Sample dossier",
    title: "Run the searches yourself",
    body: "Use the one-page sample to see which part number finds the stocked item, which returns zero, and how the manufacturer connects the two.",
  },
  {
    num: "02 · One-distributor pilot",
    title: "Choose a distributor you want to win",
    body: "Share one target account. A dossier qualifies when each of four distinct in-stock products has a documented part-number search that returns zero.",
  },
  {
    num: "03 · More accounts",
    title: "Check more distributors on your list",
    body: "Choose the distributors your team wants to approach next. Use each qualifying dossier to show a specific search gap on a first call.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Do you need a login to the distributor’s systems?",
    answer:
      "We check public storefronts and manufacturer catalogs. We run the same searches a buyer can make without signing in.",
  },
  {
    question: "What qualifies a distributor for a dossier?",
    answer:
      "At least four distinct products must be in stock and available to order. For each product, the store’s own part number must find it, and a documented alternate part number must return zero results.",
  },
  {
    question: "Can we start with one distributor?",
    answer:
      "Yes. Share the website of one truck-parts distributor you want to work with. You can also request the one-page sample to see how the evidence is presented.",
  },
  {
    question: "Can the dossier tell us why search failed?",
    answer:
      "The dossier shows exactly where the search failed. Your team can rerun it with the distributor and use the catalog reference to investigate how alternate part numbers reach storefront search.",
  },
];

export default function HomePage() {
  return (
    <>
      <section id="overview" className="hero">
        <div className="hero-backdrop" aria-hidden="true">
          <img
            src="/hero-truck-air-spring.webp"
            alt=""
            className="hero-backdrop-img"
            fetchPriority="high"
          />
          <div className="hero-backdrop-scrim" />
        </div>

        <div className="container hero-content">
          <div className="hero-left">
            <p className="hero-kicker">
              For ecommerce agencies
            </p>

            <h1 className="hero-title">
              The part is in stock.{" "}
              <span className="hero-title-accent">
                The search returns zero results.
              </span>
            </h1>

            <p className="hero-subtitle">
              Show a truck-parts distributor which part-number searches return
              zero results even though the products are in stock.
            </p>
          </div>
        </div>
      </section>

      <section id="captures" className="section section-trace">
        <div className="container">
          <span className="section-label">Search walkthrough</span>
          <h2 className="section-title">
            Two searches for the same part
          </h2>
          <p className="section-lead">
            The distributor’s own part number finds the item in stock. A
            matching number from the manufacturer’s catalog returns zero
            results.
          </p>

          <CaptureViewer />
        </div>
      </section>

      <section id="anatomy" className="section section-editorial">
        <div className="container">
          <span className="section-label">Why it matters</span>
          <h2 className="section-title">
            Buyers bring their own part numbers
          </h2>
          <p className="section-lead">
            A buyer may start with a number stamped on a worn part or copied
            from a maintenance record. That number can differ from the one
            the distributor uses.
          </p>

          <div className="editorial-cols">
            <article className="editorial-col">
              <div className="editorial-step">Cross-references</div>
              <h3 className="editorial-title">One part can have several numbers</h3>
              <p className="editorial-body">
                The original manufacturer, an aftermarket brand, and the
                distributor may each use a different number for the same
                application.
              </p>
            </article>

            <article className="editorial-col">
              <div className="editorial-step">Buyer experience</div>
              <h3 className="editorial-title">Zero results can hide stocked parts</h3>
              <p className="editorial-body">
                When search misses a documented match, the buyer may leave
                thinking the distributor doesn’t carry the part.
              </p>
            </article>

            <article className="editorial-col">
              <div className="editorial-step">Agency discovery</div>
              <h3 className="editorial-title">Give your first call a starting point</h3>
              <p className="editorial-body">
                Show the stocked part and the zero-result search side by side.
                Ask how matching part numbers get from the catalog into
                storefront search.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="deliverable" className="section section-deliverable">
        <div className="container">
          <span className="section-label">Account dossier</span>
          <h2 className="section-title">
            Start with a one-page sample
          </h2>
          <p className="section-lead">
            See the exact searches, in-stock product listings, and manufacturer
            references your team can use on a first call with a truck-parts
            distributor.
          </p>

          <div className="deliverable-split">
            <div className="deliverable-specs">
              {DELIVERABLE_ITEMS.map((item) => (
                <div key={item.num} className="deliverable-spec">
                  <div className="editorial-step">{item.num}</div>
                  <h3 className="editorial-title">{item.title}</h3>
                  <p className="editorial-body">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="trace-stage-media">
              <img
                src="/captures/account-dossier-preview-v2.png"
                alt="Quarryline account dossier for an air spring listed at $112.80 and in stock. QL-AS4821 returns one result, and NV-4821R returns zero. The Norvale catalog links the two part numbers."
              />
            </div>
          </div>

          <InquiryForm />
        </div>
      </section>

      <section id="faq" className="section section-editorial">
        <div className="container">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">Common questions from ecommerce agencies</h2>

          <div className="faq-grid">
            {FAQ_ITEMS.map((item) => (
              <div key={item.question} className="faq-item">
                <h3 className="faq-q">{item.question}</h3>
                <p className="faq-a">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
