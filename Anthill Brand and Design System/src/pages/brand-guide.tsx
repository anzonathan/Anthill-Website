import type { ReactNode } from "react";

import { AnthillMark } from "@/components/brand/anthill-logo";
import { BrandAssets, SelectedMark } from "@/components/brand/brand-assets";
import { Link, useDocumentTitle } from "@/lib/router";

const colors = [
  { name: "Signal Orange", value: "#FF5A1F", role: "Primary action", tone: "orange" },
  { name: "Worker Amber", value: "#FFB000", role: "Highlights", tone: "amber" },
  { name: "Colony Ink", value: "#181A17", role: "Core surfaces", tone: "ink" },
  { name: "Field Cream", value: "#F4F0E6", role: "Canvas", tone: "cream" },
  { name: "Sensor Lime", value: "#C7F36A", role: "Live status", tone: "lime" },
  { name: "Alloy Gray", value: "#A6AAA0", role: "Secondary data", tone: "gray" },
];

const principles = [
  {
    number: "01",
    title: "Collective intelligence",
    text: "The system is stronger than any single node. Design should reveal relationships, not isolate parts.",
  },
  {
    number: "02",
    title: "Complex, not complicated",
    text: "Advanced robotics can remain legible. Use progressive disclosure, plain language, and strong hierarchy.",
  },
  {
    number: "03",
    title: "Built in the open",
    text: "Documentation is a product surface. Make every state observable, inspectable, and easy to share.",
  },
];

const stages = [
  { id: "01", label: "SIMULATE", detail: "Model agents + worlds" },
  { id: "02", label: "TRAIN", detail: "Optimize behaviors" },
  { id: "03", label: "ORCHESTRATE", detail: "Deploy the colony" },
  { id: "04", label: "OBSERVE", detail: "Read every signal" },
];

const logoDirections = [
  {
    id: "01",
    name: "Colony Loop",
    character: "Dynamic / systemic",
    why: "A continuous trail connects three agents, expressing feedback, coordination, and an ecosystem that never stops learning.",
  },
  {
    id: "02",
    name: "Burrow A",
    character: "Bold / iconic",
    why: "The letter A becomes a hill and tunnel. It owns the Anthill name without relying on a literal insect.",
  },
  {
    id: "03",
    name: "Friendly Scout",
    character: "Human / educational",
    why: "A soft ant mascot makes advanced robotics feel welcoming to students, builders, and first-time contributors.",
  },
  {
    id: "04",
    name: "Swarm Signal",
    character: "Technical / alive",
    why: "A central agent broadcasts to its colony, connecting the identity directly to orchestration and live observability.",
  },
  {
    id: "05",
    name: "Trail Monogram",
    character: "Elegant / ownable",
    why: "One uninterrupted path draws an A and H, turning pheromone trails into a compact software-company monogram.",
  },
  {
    id: "06",
    name: "Modular Colony",
    character: "Structured / scalable",
    why: "Interlocking modules suggest heterogeneous robots: different units combining into one dependable system.",
  },
  {
    id: "07",
    name: "Hill Horizon",
    character: "Optimistic / open",
    why: "Agents rise over a shared horizon, emphasizing exploration, field deployment, and progress made together.",
  },
  {
    id: "08",
    name: "Convergence",
    character: "Precise / industrial",
    why: "Multiple paths resolve at one destination—a direct visual metaphor for motion planning and collective decisions.",
  },
];

function LogoConcept({ id }: { id: string }) {
  const commonProps = {
    className: "logo-concept-art",
    viewBox: "0 0 160 120",
    role: "img",
    "aria-label": `Anthill logo concept ${id}`,
  } as const;

  if (id === "01") {
    return (
      <svg {...commonProps}>
        <path className="concept-stroke" d="M31 82C3 44 45 15 76 43s69 4 57-25" />
        <path className="concept-stroke" d="M31 82c25 31 71 22 76-13 4-31-36-39-52-17" />
        <circle className="concept-fill" cx="31" cy="82" r="10" />
        <circle className="concept-accent" cx="76" cy="43" r="10" />
        <circle className="concept-fill" cx="133" cy="18" r="10" />
      </svg>
    );
  }

  if (id === "02") {
    return (
      <svg {...commonProps}>
        <path
          className="concept-fill"
          fillRule="evenodd"
          d="M80 11 143 108h-30L80 55l-33 53H17L80 11Zm0 65c-16 0-27 12-27 32h54c0-20-11-32-27-32Z"
          clipRule="evenodd"
        />
        <rect className="concept-accent" x="69" y="39" width="22" height="8" />
      </svg>
    );
  }

  if (id === "03") {
    return (
      <svg {...commonProps}>
        <path
          className="concept-stroke concept-soft"
          d="M58 45 42 31M102 45l16-14M53 68 29 58M107 68l24-10M57 85 35 99M103 85l22 14"
        />
        <path
          className="concept-stroke concept-soft"
          d="M66 27C60 9 45 11 45 22M94 27c6-18 21-16 21-5"
        />
        <circle className="concept-accent" cx="80" cy="39" r="18" />
        <ellipse className="concept-fill" cx="80" cy="68" rx="21" ry="18" />
        <ellipse className="concept-fill" cx="80" cy="95" rx="27" ry="20" />
        <circle className="concept-eye" cx="73" cy="36" r="2.5" />
        <circle className="concept-eye" cx="87" cy="36" r="2.5" />
        <path className="concept-face" d="M73 44c4 5 10 5 14 0" />
      </svg>
    );
  }

  if (id === "04") {
    return (
      <svg {...commonProps}>
        <circle className="concept-accent" cx="80" cy="60" r="13" />
        <circle className="concept-stroke" cx="80" cy="60" r="31" />
        <circle className="concept-stroke concept-dash" cx="80" cy="60" r="49" />
        <circle className="concept-fill" cx="80" cy="11" r="6" />
        <circle className="concept-fill" cx="122" cy="35" r="6" />
        <circle className="concept-fill" cx="122" cy="85" r="6" />
        <circle className="concept-fill" cx="38" cy="85" r="6" />
        <circle className="concept-fill" cx="38" cy="35" r="6" />
      </svg>
    );
  }

  if (id === "05") {
    return (
      <svg {...commonProps}>
        <path
          className="concept-stroke concept-heavy"
          d="M18 99 61 20l31 79V24m0 39h47V20m-47 79h47"
        />
        <circle className="concept-accent" cx="61" cy="20" r="8" />
        <circle className="concept-accent" cx="139" cy="20" r="8" />
      </svg>
    );
  }

  if (id === "06") {
    return (
      <svg {...commonProps}>
        <path className="concept-fill" d="m80 8 24 14v28L80 64 56 50V22L80 8Z" />
        <path className="concept-accent" d="m52 55 24 14v28l-24 14-24-14V69l24-14Z" />
        <path className="concept-fill" d="m108 55 24 14v28l-24 14-24-14V69l24-14Z" />
        <circle className="concept-eye" cx="72" cy="34" r="4" />
        <circle className="concept-eye" cx="88" cy="34" r="4" />
      </svg>
    );
  }

  if (id === "07") {
    return (
      <svg {...commonProps}>
        <path className="concept-stroke concept-heavy" d="M12 99c20-47 46-71 68-71s48 24 68 71" />
        <path className="concept-stroke" d="M31 99c14-28 31-42 49-42s35 14 49 42" />
        <circle className="concept-accent" cx="80" cy="28" r="10" />
        <circle className="concept-fill" cx="49" cy="67" r="7" />
        <circle className="concept-fill" cx="111" cy="67" r="7" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path
        className="concept-stroke concept-heavy"
        d="M15 18 69 54M145 18 91 54M15 102l54-36M145 102 91 66"
      />
      <path className="concept-stroke concept-dash" d="M80 7v38M80 75v38" />
      <circle className="concept-accent" cx="80" cy="60" r="17" />
      <circle className="concept-eye" cx="80" cy="60" r="5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  );
}

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <div className={`wordmark ${light ? "wordmark--light" : ""}`}>
      <AnthillMark
        className="ant-mark"
        style={{ color: light ? "var(--cream)" : "var(--ink)", ["--logo-eyes" as string]: light ? "var(--ink)" : "var(--cream)" }}
      />
      <span>ANTHILL</span>
    </div>
  );
}

function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

function SwarmGraphic() {
  return (
    <svg className="swarm-graphic" viewBox="0 0 720 520" aria-hidden="true">
      <defs>
        <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="currentColor" strokeWidth=".7" opacity=".16" />
        </pattern>
      </defs>
      <rect width="720" height="520" fill="url(#grid)" />
      <g className="paths" fill="none" stroke="currentColor">
        <path d="M25 430C154 402 152 245 274 250s122 153 257 102 103-174 174-198" />
        <path d="M17 451c163-10 144-108 258-133 155-34 165 113 316 48 70-30 65-91 123-106" />
        <path d="M51 480c110-26 183-64 225-118 68-87 134 64 264 45 95-14 99-81 161-103" />
      </g>
      <g className="nodes">
        <circle cx="90" cy="401" r="5" />
        <circle cx="197" cy="302" r="5" />
        <circle cx="297" cy="257" r="8" />
        <circle cx="411" cy="341" r="5" />
        <circle cx="537" cy="349" r="8" />
        <circle cx="646" cy="218" r="5" />
      </g>
      <g className="signal">
        <circle cx="297" cy="257" r="26" />
        <circle cx="537" cy="349" r="26" />
      </g>
      <text x="36" y="53">
        COLONY // ONLINE
      </text>
      <text x="525" y="490">
        AGENTS 128 / 128
      </text>
    </svg>
  );
}

export default function BrandGuide() {
  useDocumentTitle("Brand system — Anthill");
  return (
    <div className="brand-guide">
    <main>
      <header className="nav-shell">
        <Link href="/" aria-label="Anthill home">
          <Wordmark />
        </Link>
        <nav aria-label="Brand guide sections">
          <a href="#foundation">Foundation</a>
          <a href="#identity">Identity</a>
          <a href="#assets">Assets</a>
          <a href="#system">System</a>
          <a href="#applications">Applications</a>
        </nav>
        <Link className="nav-cta" href="/">
          <span>Back to site</span>
          <ArrowIcon />
        </Link>
      </header>

      <section className="hero" id="foundation">
        <div className="hero-copy">
          <div className="eyebrow">OPEN SWARM ROBOTICS / BRAND SYSTEM 1.0</div>
          <h1>
            ONE COLONY.
            <br />
            <span>ENDLESS</span> MOTION.
          </h1>
          <p className="hero-intro">
            Anthill is the open-source framework for deploying heterogeneous robot swarms—from
            simulation and training to orchestration and observability.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#identity">
              View brand foundation <ArrowIcon />
            </a>
            <span className="version-note">FOR STUDENTS, LABS + INDUSTRY</span>
          </div>
        </div>
        <div className="hero-visual">
          <SwarmGraphic />
          <div className="coordinate coordinate--one">48.1351° N</div>
          <div className="coordinate coordinate--two">11.5820° E</div>
          <div className="hero-badge">
            <AnthillMark className="ant-mark" style={{ color: "var(--ink)", ["--logo-eyes" as string]: "var(--cream)" }} />
            <span>
              INTELLIGENCE
              <br />
              IN MOTION
            </span>
          </div>
        </div>
      </section>

      <section className="manifesto">
        <SectionLabel number="01">THE FOUNDATION</SectionLabel>
        <div className="manifesto-grid">
          <h2>
            BUILD THE SWARM.
            <br />
            SHARE THE KNOWLEDGE.
          </h2>
          <div className="manifesto-copy">
            <p>
              Inspired by ant colony optimization, Anthill transforms local decisions into
              coordinated movement. Our identity does the same: modular parts, one clear signal.
            </p>
            <span className="side-note">MISSION / 2025</span>
          </div>
        </div>
        <div className="principle-grid">
          {principles.map((principle) => (
            <article className="principle-card" key={principle.number}>
              <span className="principle-number">{principle.number}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="identity-section" id="identity">
        <SectionLabel number="02">VISUAL IDENTITY</SectionLabel>
        <div className="identity-heading">
          <h2>
            MODULAR
            <br />
            <em>COLONY.</em>
          </h2>
          <p>
            Direction 06 is the Anthill mark. Three hex modules — a sensing head, an orange
            action module and a support module — combine into one dependable unit, just like
            heterogeneous robots in a swarm.
          </p>
        </div>
        <SelectedMark />
        <div className="concept-intro">
          <span>CONCEPT BOARD / ROUND 01 — ARCHIVE</span>
          <p>The eight explored routes, kept for reference. 06 was selected.</p>
        </div>
        <div className="concept-grid">
          {logoDirections.map((concept) => (
            <article
              className={`concept-card ${concept.id === "06" ? "concept-card--selected" : ""}`}
              key={concept.id}
            >
              <div className="concept-card-top">
                <span>{concept.id === "06" ? "06 ✓ SELECTED" : concept.id}</span>
                <span>{concept.character}</span>
              </div>
              <div className="concept-artboard">
                <LogoConcept id={concept.id} />
              </div>
              <div className="concept-copy">
                <h3>{concept.name}</h3>
                <p>{concept.why}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="direction-prompt">
          <div>
            <span>DECISION</span>
            <h3>Direction 06: Modular Colony</h3>
          </div>
          <p>
            Geometry refined to a 112-unit grid, paired with the Space Grotesk wordmark, and
            exported for product icons, documentation, social cards and hardware decals.
          </p>
        </div>
      </section>

      <BrandAssets />

      <section className="color-section" id="system">
        <SectionLabel number="03">COLOR SYSTEM</SectionLabel>
        <div className="system-heading">
          <h2>
            FIELD TESTED.
            <br />
            SIGNAL READY.
          </h2>
          <p>
            Warm utility colors meet high-contrast digital signals. Orange identifies action; lime
            is reserved for verified, live, and connected states.
          </p>
        </div>
        <div className="palette">
          {colors.map((color, index) => (
            <div className={`swatch swatch--${color.tone}`} key={color.name}>
              <div className="swatch-top">
                <span>0{index + 1}</span>
                <span>{color.role}</span>
              </div>
              <div>
                <h3>{color.name}</h3>
                <code>{color.value}</code>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="type-section">
        <SectionLabel number="04">TYPOGRAPHY</SectionLabel>
        <div className="type-showcase">
          <div className="type-display">
            <span className="type-meta">DISPLAY / SPACE GROTESK 700</span>
            <div className="alphabet">Aa</div>
            <h2>
              COORDINATE
              <br />
              THE COMPLEX.
            </h2>
          </div>
          <div className="type-support">
            <div>
              <span className="type-meta">BODY / SPACE GROTESK 400</span>
              <p>
                Clear enough for a first-time builder. Precise enough for a robotics engineer.
                Sentence case makes long-form documentation feel direct and human.
              </p>
            </div>
            <div>
              <span className="type-meta">DATA / IBM PLEX MONO 500</span>
              <code>AGENT_023 &nbsp; ONLINE &nbsp; +12.48 m/s</code>
              <code>PATH_CONF &nbsp; 0.984 &nbsp; NOMINAL</code>
              <code>SWARM_SYNC &nbsp; 99.7% &nbsp; LOCKED</code>
            </div>
          </div>
        </div>
      </section>

      <section className="journey-section" id="applications">
        <SectionLabel number="05">PRODUCT LANGUAGE</SectionLabel>
        <div className="journey-grid">
          <div>
            <h2>
              FROM FIRST MODEL
              <br />
              TO FIELD MISSION.
            </h2>
            <p>
              One visual grammar connects every stage. Nodes are agents. Lines are decisions. Pulses
              are live events.
            </p>
          </div>
          <div className="stages">
            {stages.map((stage) => (
              <article className="stage" key={stage.id}>
                <span>{stage.id}</span>
                <div className="stage-node" />
                <h3>{stage.label}</h3>
                <p>{stage.detail}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="ui-preview">
          <div className="preview-sidebar">
            <Wordmark light />
            <div className="sidebar-links">
              <span className="active">Overview</span>
              <span>Agents</span>
              <span>Missions</span>
              <span>Telemetry</span>
            </div>
            <span className="connection">
              <i />
              COLONY CONNECTED
            </span>
          </div>
          <div className="preview-main">
            <div className="preview-header">
              <div>
                <span className="type-meta">MISSION / LIVE</span>
                <h3>Warehouse mesh 04</h3>
              </div>
              <span className="live-pill">● 128 AGENTS ONLINE</span>
            </div>
            <div className="metric-row">
              <div>
                <span>Coverage</span>
                <strong>94.8%</strong>
              </div>
              <div>
                <span>Sync latency</span>
                <strong>12ms</strong>
              </div>
              <div>
                <span>Tasks complete</span>
                <strong>1,284</strong>
              </div>
            </div>
            <div className="telemetry-map">
              <SwarmGraphic />
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div>
          <Wordmark light />
          <p>Open infrastructure for collective intelligence.</p>
        </div>
        <h2>MOVE AS ONE.</h2>
        <div className="footer-meta">
          <span>OPEN SOURCE / BUILT IN THE OPEN</span>
          <span>ANTHILL © 2025</span>
        </div>
      </footer>
    </main>
    </div>
  );
}
