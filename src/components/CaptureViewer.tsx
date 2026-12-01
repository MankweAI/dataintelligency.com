interface TraceStage {
  id: string;
  num: string;
  time: string;
  heading: string;
  explanation: string;
  image: string;
  alt: string;
}

const TRACE_STAGES: TraceStage[] = [
  {
    id: "hop1",
    num: "01",
    time: "Stock check",
    heading: "Confirm the part is in stock",
    explanation:
      "Start with a product the distributor has in stock and can sell online. Record the store’s part number, listed price, and product page.",
    image: "/captures/stage1-stock-check-v2.png",
    alt: "Quarryline product page for truck air spring QL-AS4821 at $112.80, showing In Stock and an Add to Cart button.",
  },
  {
    id: "hop2",
    num: "02",
    time: "Cross-reference",
    heading: "Confirm the part numbers match",
    explanation:
      "Use a manufacturer’s catalog to confirm that an OEM or aftermarket part number matches the stocked product. Record the number exactly as printed.",
    image: "/captures/stage2-cross-reference-v2.png",
    alt: "Manufacturer catalog entry matching Norvale NV-4821R to distributor part QL-AS4821 for heavy-duty truck suspension.",
  },
  {
    id: "hop3",
    num: "03",
    time: "Search test",
    heading: "Run both searches on the storefront",
    explanation:
      "Search the distributor’s own part number to confirm the stocked product appears. Then search the matching number exactly as printed and record whether it returns zero results.",
    image: "/captures/stage3-search-results-v2.png",
    alt: "Side-by-side Quarryline searches. QL-AS4821 finds one in-stock truck air spring at $112.80. NV-4821R returns zero results.",
  },
  {
    id: "hop4",
    num: "04",
    time: "Account dossier",
    heading: "Put the evidence on one page",
    explanation:
      "Bring the in-stock listing, the catalog reference, and both search results together. Your team can rerun the searches with the distributor on a first call.",
    image: "/captures/stage4-account-dossier-v2.png",
    alt: "Quarryline account dossier showing the in-stock $112.80 air spring. QL-AS4821 found one result, NV-4821R found zero, and the Norvale interchange catalog links both part numbers.",
  },
];

export function CaptureViewer() {
  const total = TRACE_STAGES.length;
  return (
    <div className="trace-stages">
      {TRACE_STAGES.map((stage, idx) => (
        <article key={stage.id} className="trace-stage-row">
          <div className="trace-stage-copy">
            <div className="trace-stage-tag">
              <span className="trace-stage-counter">
                Stage {idx + 1}/{total}
              </span>
              <span className="trace-stage-sub">{stage.time}</span>
            </div>
            <h3 className="trace-heading">{stage.heading}</h3>
            <p className="trace-prose">{stage.explanation}</p>
          </div>

          <div className="trace-stage-media">
            <img src={stage.image} alt={stage.alt} />
          </div>
        </article>
      ))}
    </div>
  );
}
