import BlobDecorations from "./BlobDecorations";

interface PageShellProps {
  title: string;
  children: React.ReactNode;
}

export default function PageShell({ title, children }: PageShellProps) {
  return (
    <div className="relative min-h-screen px-6 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Page heading */}
        <div className="relative inline-block mb-10">
          <h1
            className="text-4xl font-black relative z-10"
            style={{ color: "#1a1a1a", fontFamily: "var(--font-nunito)" }}
          >
            {title}
          </h1>
          {/* Underline accent */}
          <div
            className="absolute -bottom-2 left-0 h-3 w-full opacity-40 rounded-full"
            style={{ backgroundColor: "#e8998d" }}
          />
        </div>

        {children}
      </div>

    </div>
  );
}

/* ── Reusable sub-components for subtopic pages ── */

export function PlaceholderImage({ label = "[ Image goes here ]" }: { label?: string }) {
  return (
    <div
      className="w-full rounded-2xl flex items-center justify-center text-sm font-semibold mb-6"
      style={{
        backgroundColor: "#e5e7eb",
        color: "#6b7280",
        height: "220px",
        fontFamily: "var(--font-nunito)",
        border: "2px dashed #d1d5db",
      }}
    >
      {label}
    </div>
  );
}

export function PlaceholderChart({ label = "[ Graph / Chart / Infographic goes here ]" }: { label?: string }) {
  return (
    <div
      className="w-full rounded-2xl flex items-center justify-center text-sm font-semibold my-6"
      style={{
        backgroundColor: "#fef3c7",
        color: "#92400e",
        height: "200px",
        fontFamily: "var(--font-nunito)",
        border: "2px dashed #fbbf24",
      }}
    >
      {label}
    </div>
  );
}

export function QuoteBlock({ text = "[ Direct quote goes here ]", citation = "Author, Source, Year" }: { text?: string; citation?: string }) {
  return (
    <blockquote
      className="my-6 pl-5 py-4 pr-4 rounded-xl"
      style={{
        borderLeft: "5px solid #6b8cba",
        backgroundColor: "rgba(107,140,186,0.08)",
        fontFamily: "var(--font-nunito)",
      }}
    >
      <p className="italic text-base mb-2" style={{ color: "#374151" }}>
        &ldquo;{text}&rdquo;
      </p>
      <cite className="text-sm font-semibold not-italic" style={{ color: "#6b8cba" }}>
        {citation}
      </cite>
    </blockquote>
  );
}

export function ContentCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-6 mb-6 shadow-sm"
      style={{
        backgroundColor: "#ffffff",
        fontFamily: "var(--font-nunito)",
      }}
    >
      {children}
    </div>
  );
}

export function SectionImage({ src, alt, publisher }: { src: string; alt: string; publisher: string }) {
  return (
    <div className="w-full mb-6">
      <img
        src={src}
        alt={alt}
        className="w-full rounded-2xl"
        style={{ objectFit: "contain" }}
      />
      <p
        className="mt-2 text-xs text-center"
        style={{ color: "#6b7280", fontFamily: "var(--font-nunito)" }}
      >
        Sourced from {publisher}
      </p>
    </div>
  );
}
