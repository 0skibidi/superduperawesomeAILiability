export type BlobVariant = "home" | "subtopic";

interface BlobDecorationsProps {
  variant?: BlobVariant;
}

export default function BlobDecorations({ variant = "home" }: BlobDecorationsProps) {
  if (variant === "home") {
    return (
      <>
        {/* Top-left green blob */}
        <div
          className="blob absolute -top-10 -left-10 w-48 h-44 opacity-80 pointer-events-none"
          style={{ backgroundColor: "#7bc8a4" }}
          aria-hidden="true"
        />
        {/* Top-right green blob (smaller) */}
        <div
          className="blob absolute -top-6 right-4 w-28 h-24 opacity-70 pointer-events-none"
          style={{
            backgroundColor: "#7bc8a4",
            borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%",
          }}
          aria-hidden="true"
        />
        {/* Bottom-left green blob */}
        <div
          className="blob absolute bottom-0 -left-6 w-40 h-36 opacity-75 pointer-events-none"
          style={{
            backgroundColor: "#7bc8a4",
            borderRadius: "70% 30% 40% 60% / 30% 60% 40% 70%",
          }}
          aria-hidden="true"
        />
        {/* Bottom-right purple blob */}
        <div
          className="blob absolute -bottom-6 -right-6 w-44 h-40 opacity-80 pointer-events-none"
          style={{
            backgroundColor: "#b57bee",
            borderRadius: "30% 70% 60% 40% / 50% 40% 60% 50%",
          }}
          aria-hidden="true"
        />
        {/* Top dots line */}
        <div
          className="absolute top-4 left-0 w-full flex items-center gap-1 pointer-events-none"
          aria-hidden="true"
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: "#1a1a1a", opacity: 0.4 }}
            />
          ))}
        </div>
        {/* Bottom dots line */}
        <div
          className="absolute bottom-4 left-0 w-full flex items-center gap-1 pointer-events-none"
          aria-hidden="true"
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: "#1a1a1a", opacity: 0.4 }}
            />
          ))}
        </div>
      </>
    );
  }

  // subtopic variant — lighter decoration
  return (
    <>
      <div
        className="blob absolute -top-8 -right-8 w-32 h-28 opacity-60 pointer-events-none"
        style={{ backgroundColor: "#7bc8a4" }}
        aria-hidden="true"
      />
      <div
        className="blob absolute -bottom-6 -left-6 w-28 h-24 opacity-55 pointer-events-none"
        style={{
          backgroundColor: "#b57bee",
          borderRadius: "30% 70% 60% 40% / 50% 40% 60% 50%",
        }}
        aria-hidden="true"
      />
    </>
  );
}
