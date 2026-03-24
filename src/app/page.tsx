import TeamMemberCard from "@/components/ui/team-member-card";
import ScrollIndicator from "@/components/ui/scroll-indicator";
import { LandingAccordionItem } from "@/components/ui/interactive-image-accordion";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* ── HERO SECTION ── */}
      <section className="relative min-h-screen flex items-center px-8 py-16 bg-[#f9f9f2] overflow-hidden">
        <LandingAccordionItem />
        <ScrollIndicator />
      </section>

      {/* ── CONTENT AREA ── */}
      <div className="max-w-5xl mx-auto px-6 pb-20 flex flex-col gap-8">

        {/* ── THE WHY ── */}
        <section
          className="rounded-3xl p-8 shadow-sm relative overflow-hidden"
          style={{ backgroundColor: "#ffffff" }}
        >
          <h2
            className="text-2xl font-black mb-3 relative z-10"
            style={{ color: "#1a1a1a", fontFamily: "var(--font-nunito)" }}
          >
            Why?
          </h2>
          <div
            className="h-1 w-16 rounded-full mb-4"
            style={{ backgroundColor: "#e8998d" }}
          />
          <p
            className="text-base leading-relaxed relative z-10"
            style={{ color: "#6b7280", fontFamily: "var(--font-nunito)" }}
          >
            Have you ever seen an AI generated video and thought to yourself, &ldquo;Wow, I&apos;m totally going to get scammed in the future.&rdquo; just because the video seems so real? It might scare you that we&apos;re already at that point, only 0.1% of people in the world can tell AI generated images compared to real ones now (iProov). It&apos;s no question that this technology will be used to harm and likely illegal activity, which is why I wanted to know where this liability falls exactly.
          </p>
          <p
            className="text-base leading-relaxed relative z-10 mt-3"
            style={{ color: "#6b7280", fontFamily: "var(--font-nunito)" }}
          >
            Feel free to test out if you can really tell AI from reality now:{" "}
            <a
              href="https://realitycheckk.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2"
              style={{ color: "#6b8cba" }}
            >
              realitycheckk.com
            </a>
          </p>
        </section>

        {/* ── ABOUT ME ── */}
        <section
          className="rounded-3xl overflow-hidden shadow-sm relative"
          style={{ backgroundColor: "#ffffff" }}
        >
          <div className="px-8 pt-8">
            <h2
              className="text-2xl font-black mb-3"
              style={{ color: "#1a1a1a", fontFamily: "var(--font-nunito)" }}
            >
              About Me
            </h2>
            <div
              className="h-1 w-16 rounded-full mb-4"
              style={{ backgroundColor: "#b57bee" }}
            />
          </div>
          <div className="px-8">
            <TeamMemberCard
              position="left"
              firstName="Gabriel"
              lastName="Gonzalez"
              jobPosition="Student"
              imageUrl="/avatar.svg"
              description="Hey, I'm Gabe! In my free time I like playing soccer, watching MMA, scrolling on Tik-Tok, playing video games, and building websites (if you can't tell). I also am really interested in tech, especially startups. Furthermore, I'm also a big advocate for safe practices of AI."
            />
          </div>
        </section>

      </div>
    </div>
  );
}
