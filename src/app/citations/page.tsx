import PageShell from "@/components/PageShell";

const citations = [
  {
    id: 1,
    text: 'Brimblecombe, Fiona. "THREE: How Online Defamation Cases Are Decided". Defamation in the Digital Age and the \'Right to be Forgotten\'. Bristol, UK: Bristol University Press, 2025.',
    url: "https://doi.org/10.51952/9781529243024.ch003",
    accessed: "Web. 17 Mar. 2026.",
  },
  {
    id: 2,
    text: "Enqvist, Lena. \"'Human Oversight' in the EU Artificial Intelligence Act: What, When and by Whom?\" Law, Innovation and Technology, vol. 15, no. 2, Informa UK Limited, July 2023, pp. 508–35.",
    url: "https://doi.org/10.1080/17579961.2023.2245683",
    accessed: "Accessed 17 Mar. 2026.",
  },
  {
    id: 3,
    text: 'Hacker, Philipp. "The European AI Liability Directives – Critique of a Half-Hearted Approach and Lessons for the Future." Computer Law & Security Review, vol. 51, Elsevier BV, Nov. 2023, p. 105871.',
    url: "https://doi.org/10.1016/j.clsr.2023.105871",
    accessed: "Accessed 17 Mar. 2026.",
  },
  {
    id: 4,
    text: 'Schuett, Jonas. "Risk Management in the Artificial Intelligence Act." European Journal of Risk Regulation, vol. 15, no. 2, Feb. 2023, pp. 367–85.',
    url: "https://doi.org/10.1017/err.2023.1",
    accessed: "Accessed 17 Mar. 2026.",
  },
  {
    id: 5,
    text: 'Shen, Kaiyan. "Hallucinated Harm: Legal Liability for AI-Generated False Content in Mass Media." Advances in Social Behavior Research, vol. 16, no. 10, EWA Publishing, Nov. 2025, pp. 57–63.',
    url: "https://doi.org/10.54254/2753-7102/2025.29861",
    accessed: "Accessed 17 Mar. 2026.",
  },
];

export default function CitationsPage() {
  return (
    <PageShell title="Citations">
      <div
        className="rounded-2xl p-6 shadow-sm flex flex-col gap-4"
        style={{
          backgroundColor: "#ffffff",
          fontFamily: "var(--font-nunito)",
        }}
      >
        {citations.map((c) => (
          <p key={c.id} className="text-sm leading-relaxed" style={{ color: "#374151" }}>
            {c.text}{" "}
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 break-all"
              style={{ color: "#6b8cba" }}
            >
              {c.url}
            </a>
            {". "}
            {c.accessed}
          </p>
        ))}
      </div>
    </PageShell>
  );
}
