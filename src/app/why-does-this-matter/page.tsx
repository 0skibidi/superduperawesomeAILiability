import PageShell, {
  QuoteBlock,
  ContentCard,
  SectionImage,
} from "@/components/PageShell";

export default function WhyDoesThisMatterPage() {
  return (
    <PageShell title="Why does this matter">

      <SectionImage
        src="/why-does-this-matter-main.jpeg"
        alt="Why AI liability matters"
        publisher="iStock"
      />

      {/* Opening scenario */}
      <div
        className="rounded-2xl p-6 mb-6 shadow-sm"
        style={{
          backgroundColor: "rgba(232,153,141,0.08)",
          borderLeft: "5px solid #e8998d",
          fontFamily: "var(--font-nunito)",
        }}
      >
        <p className="text-sm leading-relaxed italic" style={{ color: "#374151" }}>
          Picture this, you&rsquo;ve just been framed for using derogatory language online. Your job,
          relationships, and social reputation are all at risk because of this. Knowing that you
          haven&rsquo;t done this, you ask for proof like any person would in this situation. Then, you
          notice a video circulating of an AI generated version of you spewing said derogatory language,
          it looks too real. Since you know this isn&rsquo;t real, you contact your lawyer and try to sue
          whoever is responsible for this. The problem is, you&rsquo;re not sure who should be held
          accountable the creators of the AI video generating application or the person who created the
          video and exactly to what extent.
        </p>
      </div>

      {/* Key issues + hallucinations */}
      <ContentCard>
        <ul className="list-disc list-inside space-y-2 text-sm mb-4" style={{ color: "#374151" }}>
          <li>AI deepfakes can falsely attribute harmful speech, putting reputations and livelihoods at risk</li>
          <li>AI &ldquo;hallucinations&rdquo; create a misinformation feedback loop with serious legal consequences</li>
          <li>Existing laws like defamation statutes and Section 230 were not designed with AI-generated content in mind</li>
        </ul>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          One of the biggest problems related to AI are things called &ldquo;hallucinations&rdquo;, this is when
          generative AI fabricates content and then presents it as fact. This is why many educational institutions
          ban the use of generative AI, it causes a misinformation feedback loop. These hallucinations often lead
          to things beyond factual errors too such as defamatory statements, false accusations, and made up quotes
          attributed to real people. These things are all illegal and create legal confusion. (Shen) Because of
          this the integrity of many people are at risk, journalists who use AI are likely to publish false content
          about real people and individuals that are falsely accused/misrepresented have legal claims but no clear
          defendant. (Brimblecombe)
        </p>
      </ContentCard>

      <QuoteBlock
        text="As AI journalism advances, both legal systems must find new tools to allocate liability, ensure compliance, and protect individual rights without stifling innovation."
        citation="Shen, 62"
      />

      {/* Toolster infographic */}
      <SectionImage
        src="/tootlster-infographic.png"
        alt="How many people can correctly identify AI generated content — Toolster infographic"
        publisher="Toolster"
      />

      {/* Laws not built for AI + urgency + balance */}
      <ContentCard>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "#374151" }}>
          The other problem is that current existing laws weren&rsquo;t designed with AI in mind. For example,
          defamation law assumes a human author with either internet or negligence and AI doesn&rsquo;t fit into
          either. Furthermore, Section 230 in the US was designed with the means to protect
          platforms/applications from user generated content and not AI generated content where the platforms
          generate that content.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "#374151" }}>
          Now, it is more urgent than ever to take these matters seriously as AI tools are being deployed more
          widely than ever, and law is the one trying to catch up. It&rsquo;s also becoming more and more
          apparent that profits don&rsquo;t mean that safety is in mind.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "#374151" }}>
          On the other hand, we don&rsquo;t want to regulate AI to the point where it&rsquo;s limiting the
          development of technology. As it brings many positives into the world, especially medically.
          Furthermore, the U.S is not incentivised to limit AI as much as they want to keep up with the EU and
          China in terms of development.
        </p>
      </ContentCard>

      <QuoteBlock
        text="profit incentives do not automatically encourage robust safety efforts."
        citation="Brimblecombe, 95"
      />

    </PageShell>
  );
}
