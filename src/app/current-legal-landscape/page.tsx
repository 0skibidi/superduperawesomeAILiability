import PageShell, {
  QuoteBlock,
  ContentCard,
  SectionImage,
} from "@/components/PageShell";

export default function CurrentLegalLandscapePage() {
  return (
    <PageShell title="Current legal landscape">

      <SectionImage
        src="/current-legal-landscape-main.png"
        alt="Current legal landscape for AI"
        publisher="LinkedIn"
      />

      <ContentCard>
        <ul className="list-disc list-inside space-y-2 text-sm mb-4" style={{ color: "#374151" }}>
          <li>The U.S. prioritizes free speech, shielding platforms and AI companies from liability under Section 230</li>
          <li>China uses a &ldquo;liability chain&rdquo; model, holding developers responsible and requiring safety guardrails</li>
          <li>Neither framework was designed with AI in mind, creating significant gaps in accountability</li>
        </ul>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "#374151" }}>
          The current legal landscape is also very interesting, especially due to the different approaches by both
          Chinese and American legal systems.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "#374151" }}>
          The United States approach mainly comes from Section 230 of the Communications Decency Acts which shields
          platforms from taking the liability for user generated content. Along with this, the &ldquo;actual
          malice&rdquo; standard from the NYT v. Sullivan makes most defamation claims extremely difficult to win.
          Basically, you have to figure out a way to prove the publisher knew the content they had was false or if
          they acted with some sort of reckless disregard. Overall, this creates a precedent that prioritizes free
          speech over preventing possible harms to people. However, the problem is that the framework assumes that
          it&rsquo;s a human publisher that has both knowledge and intent, this isn&rsquo;t what actually occurs
          with AI since it doesn&rsquo;t have sentience. Overall, this results with AI companies being protected
          from taking liability of false AI generated content under current US law, even if their tools cause harm.
          (Shen)
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          The Chinese take it in a different approach, they prefer a more dignity centered model which prioritizes
          a person&rsquo;s individual reputation over their freedom of speech. Their system works like a chain, it
          goes from user to platform to the AI developer. This &ldquo;liability chain&rdquo; means that developers
          can be held responsible even if they didn&rsquo;t directly create the harmful output. This causes the
          developers to program guardrails into their AI to create protective oversight of their users, although
          limiting the progress they make with their AI. Overall, China, unlike the USA, prefers safety instead of
          fast innovation. (Shen)
        </p>
      </ContentCard>

      <QuoteBlock
        text="Overall, the recurring theme here is that the AIA is predominately directed at the providers, with no or indirect links between provider and user responsibilities. This legal arrangement thus signals a prioritisation of system level safeguarding."
        citation="Enqvist, 1"
      />

      <SectionImage
        src="/current-legal-landscape-infographic.png"
        alt="Enterprise AI governance infographic"
        publisher="Enterprise AI Governance"
      />

      <ContentCard>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          The problem with both of these frameworks is that they weren&rsquo;t ever created with AI in mind,
          they&rsquo;re basically trying to fit old laws into developing technology. This causes many gaps which
          I will touch upon more in the &ldquo;gaps section&rdquo;. (Schuett)
        </p>
      </ContentCard>

      <QuoteBlock
        text="The two half-hearted directives do not add up to one convincing whole."
        citation="Hacker, 2"
      />

    </PageShell>
  );
}
