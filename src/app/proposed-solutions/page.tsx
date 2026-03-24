import PageShell, {
  QuoteBlock,
  ContentCard,
  SectionImage,
} from "@/components/PageShell";

export default function ProposedSolutionsPage() {
  return (
    <PageShell title="Proposed Solutions">

      <SectionImage
        src="/proposed-solutions-main.png"
        alt="Proposed solutions for AI liability"
        publisher="Tech Policy Press"
      />

      <ContentCard>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          There are many different proposed solutions to the AI liability problem.
        </p>
      </ContentCard>

      {/* Solution 1 */}
      <ContentCard>
        <p className="text-sm font-bold mb-2" style={{ color: "#1a1a1a" }}>
          1. Tiered / Risk-Based Liability Models
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          Basically, they believe liability should be proportional to the risk level of the AI system. For
          example, high risk systems such as credit scoring, medical diagnosis, and hiring should all fix
          very strict liability without any need to prove faults. Less risky systems should face presumptions
          of fault or casually, and would be easier to prove than full fault-based, but not automatic either.
          Consumer facing systems would remain fault based and the plaintiff must prove negligence. Essentially,
          the foundation models such as Open AI would only be facing liability in high risk deployment contexts.
          (Hacker)
        </p>
      </ContentCard>

      {/* Solution 2 */}
      <ContentCard>
        <p className="text-sm font-bold mb-2" style={{ color: "#1a1a1a" }}>
          2. Strict Liability vs Negligence Standards
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          Strict liability means that the developer is liable if their system causes any harm, without any
          need to prove if they were careless. Negligence standards mean that the developer is only liable if
          they failed to take any sort of reasonable precautions. However, this is often not used due to it
          being so hard for the plaintiffs to prove as &ldquo;reasonable&rdquo; is very vague.
        </p>
      </ContentCard>

      <QuoteBlock
        text="Only strict liability makes the injurer fully internalize the harm the system causes."
        citation="Hacker, 12"
      />

      <SectionImage
        src="/proposed-solutions-infographic.jpg"
        alt="Proposed AI liability solutions infographic"
        publisher="Adobe Stock"
      />

      {/* Solution 3 */}
      <ContentCard>
        <p className="text-sm font-bold mb-2" style={{ color: "#1a1a1a" }}>
          3. Hybrid Multi-Mechanism
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          This solution is a mix of many different legal mechanisms. This would combine Tort liability which
          would handle individual harm after the fact through civil lawsuits and then provide compensation to
          the victims. Criminal sanctions which would deter malicious misuse through punishment like jail time
          and create accountability for intentional harms. Finally, implementing thorough regulation like China
          does through their algorithm registration requirements.
        </p>
      </ContentCard>

      <QuoteBlock
        text="A practical path forward may lie in a hybrid model combining tort liability, criminal sanctions for malicious misuse, and administrative supervision to balance innovation with harm prevention."
        citation="Shen, 61"
      />

    </PageShell>
  );
}
