import PageShell, {
  QuoteBlock,
  ContentCard,
  SectionImage,
} from "@/components/PageShell";

export default function WhatsMissingGapsPage() {
  return (
    <PageShell title="What's missing / Gaps">

      <SectionImage
        src="/whats-missing-gaps-main.jpeg"
        alt="What's missing in AI regulation"
        publisher="The Stringing Fly"
      />

      <ContentCard>
        <ul className="list-disc list-inside space-y-2 text-sm mb-4" style={{ color: "#374151" }}>
          <li>Article 9 requires &ldquo;acceptable&rdquo; risk reduction but never defines what acceptable means</li>
          <li>Article 14 leaves the what, when, and by whom of oversight entirely unspecified</li>
          <li>Environmental harms, explainability gaps, and voluntary compliance all remain unaddressed</li>
        </ul>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          There are still many gaps you may have noticed in determining AI liability.
        </p>
      </ContentCard>

      {/* Gap 1 - Article 9 */}
      <ContentCard>
        <p className="text-sm font-bold mb-2" style={{ color: "#1a1a1a" }}>
          Article 9 — Undefined &ldquo;Acceptable&rdquo; Risk
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          If you recall, Article 9 requires providers to reduce residual risk to an &ldquo;acceptable&rdquo;
          level, yet they never do exactly define what acceptable really means. This has made big problems in
          the AI ethics community because researchers have trouble coming up with concrete definitions to
          different problems, a huge component of legality. We also do not have benchmarks to show what risk
          is acceptable, it&rsquo;s something that is self assessed. (Schuett)
        </p>
      </ContentCard>

      <QuoteBlock
        text="Providers are left to their own devices. They also cannot rely on the literature, because defining normative thresholds is still an open problem in AI ethics."
        citation="Schuett, 4"
      />

      {/* Gap 2 - Article 14 */}
      <ContentCard>
        <p className="text-sm font-bold mb-2" style={{ color: "#1a1a1a" }}>
          Article 14 — Regulatory Gray Areas in Oversight
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          Article 14 gives providers discretion in determining what info overseers see, then when oversight
          is triggered, and then what capabilities must be set in place. This only causes multiple regulatory
          gray areas where compliance becomes something that is subjective. Most of the time, the what, when,
          and by whom remains entirely unspecified.
        </p>
      </ContentCard>

      <QuoteBlock
        text="More detail on the 'what', 'when' and 'by whom' would help improve the accountability of not only system providers, but also of users as well as the individual human overseers."
        citation="Enqvist, 9"
      />

      <SectionImage
        src="/whats-missing-gaps-infographic.webp"
        alt="AI regulation gaps infographic"
        publisher="Strike Graph"
      />

      {/* Other uncovered harms */}
      <ContentCard>
        <p className="text-sm font-bold mb-2" style={{ color: "#1a1a1a" }}>
          Other Uncovered Harms
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          There are other harms not covered by developing frameworks such as the environmental impacts of AI
          training in development, they use massive amounts of energy and carbon emissions. Furthermore, many
          explainability gaps happen when AI causes harm, yet the victims many times can&rsquo;t even argue
          why it happened which makes causation impossible to prove. The EU AI act only applies strict
          requirements to &ldquo;high risk&rdquo; AI&rsquo;s that I recently mentioned, such as medical
          devices. Furthermore, companies often face profit incentives that don&rsquo;t always automatically
          align with safety standards. So, without external enforcement compliance tends to be voluntary and
          because of that inconsistent. In a way, a gap is not taking action for regulations.
        </p>
      </ContentCard>

    </PageShell>
  );
}
