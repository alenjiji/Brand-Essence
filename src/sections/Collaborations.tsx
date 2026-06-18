import type { ReactNode } from "react";
import { Eyebrow, SpotImage, Tag } from "../design-system/components";
import type { SpotAccent } from "../design-system/components";
import { Reveal } from "./Reveal";

interface Block {
  company: string;
  name: string;
  role?: string;
  line: ReactNode;
  tag: string;
  accent: SpotAccent;
}

const BLOCKS: Block[] = [
  {
    company: "Kochi Metro Rail",
    name: "Elattuvalapil Sreedharan",
    role: "The Metro Man of India",
    line: (
      <>
        A <span className="accent">visionary</span> we've been privileged to work
        with. Proudly associated with Kochi Metro Rail Limited.
      </>
    ),
    tag: "Kochi Metro Rail Limited",
    accent: "side",
  },
  {
    company: "V-Guard",
    name: "Kochouseph Chittilappilly",
    role: "Founder, V-Guard Industries",
    line: (
      <>
        A luminary we've proudly partnered with — the one who built a{" "}
        <span className="accent">trusted</span> name in electrical &amp; home
        solutions.
      </>
    ),
    tag: "V-Guard Industries",
    accent: "corner",
  },
  {
    company: "Synthite",
    name: "Synthite Industries",
    role: "South India's renowned leader in spice extracts, oils & natural colours",
    line: (
      <>
        Delighted to have added <span className="accent">aesthetics</span> to the
        world of aromas and colours.
      </>
    ),
    tag: "Synthite Industries",
    accent: "center",
  },
];

function CollaborationBlock({
  company,
  name,
  role,
  line,
  tag,
  accent,
  flip,
}: Block & { flip: boolean }) {
  const image = (
    <div className="be-grid__media">
      <SpotImage
        alt={name}
        accent={accent}
        ratio="5 / 4"
        credit={`Collaboration — ${company}`}
        placeholderLabel={company}
      />
    </div>
  );
  const text = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)",
        maxWidth: "46ch",
      }}
    >
      <Eyebrow>{`Collaboration — ${company}`}</Eyebrow>
      <h3 className="display-l" style={{ marginTop: "var(--space-1)" }}>
        {name}
      </h3>
      {role && (
        <span
          style={{
            fontSize: "var(--text-body-sm)",
            fontWeight: 500,
            color: "var(--text-muted)",
          }}
        >
          {role}
        </span>
      )}
      <p
        style={{
          margin: "var(--space-2) 0 0",
          fontSize: "var(--text-body-lg)",
          color: "var(--text-body)",
          textWrap: "pretty",
        }}
      >
        {line}
      </p>
      <div style={{ marginTop: "var(--space-2)" }}>
        <Tag>{tag}</Tag>
      </div>
    </div>
  );
  return (
    <Reveal
      className="be-grid be-grid--image-first"
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
        gap: "var(--space-12)",
        alignItems: "center",
      }}
    >
      {flip ? (
        <>
          {text}
          {image}
        </>
      ) : (
        <>
          {image}
          {text}
        </>
      )}
    </Reveal>
  );
}

/**
 * Collaborations — three peer associations, alternating image-left / image-right.
 * Never numbered 01/02/03 — labelled with eyebrows like exhibition plates.
 */
export function Collaborations() {
  return (
    <section id="collaborations" className="section">
      <div
        className="container"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-16)",
        }}
      >
        <Reveal
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-4)",
            maxWidth: "42ch",
          }}
        >
          <Eyebrow>Trusted by</Eyebrow>
          <h2 className="display-l">
            The people and companies we've helped{" "}
            <span className="accent">stand out</span>.
          </h2>
        </Reveal>

        {BLOCKS.map((b, i) => (
          <CollaborationBlock key={b.name} {...b} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
