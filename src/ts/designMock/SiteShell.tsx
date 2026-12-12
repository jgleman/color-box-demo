// Design mock (two-page plan, task 4): the shared header and nav. Delete when task 7 builds them.
import type { ReactNode } from "react";
import CopyToClipboard from "@components/CopyToClipboard";
import ThemeToggle from "@components/ThemeToggle";

export type Page = "library" | "learn";

const INSTALL = "npm install @jgleman/color-box";
const VERSION = "3.0.0-alpha.2";

function RegistrationTarget() {
  return (
    <span className="strip-target">
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      >
        <circle cx="10" cy="10" r="6" />
        <circle cx="10" cy="10" r="2.5" />
        <path d="M10 0v20M0 10h20" />
      </svg>
    </span>
  );
}

const RAMP = [
  "bg-zone-0",
  "bg-zone-1",
  "bg-zone-2",
  "bg-zone-3",
  "bg-zone-4",
  "bg-zone-5",
  "bg-zone-6",
  "bg-zone-7",
  "bg-zone-8",
  "bg-zone-9",
  "bg-zone-10",
];

function ControlStrip() {
  return (
    <div className="control-strip" aria-hidden="true">
      <RegistrationTarget />
      <span className="bg-[#00a0e0]" />
      <span className="bg-[#e6007e]" />
      <span className="bg-[#ffed00]" />
      <span className="bg-zone-0" />
      <span className="strip-label">L</span>
      {RAMP.map((zone) => (
        <span key={zone} className={zone} />
      ))}
      <span className="strip-label">P3</span>
      <span className="bg-[color(display-p3_1_0_0)]" />
      <span className="bg-[color(display-p3_0_1_0)]" />
      <span className="bg-[color(display-p3_0_0_1)]" />
      <RegistrationTarget />
    </div>
  );
}

/**
 * One link to the other page, drawn like the theme button so it reads as a control: Learn about color
 * from the library, and back to the library from Learn.
 */
function PageSwitch({ current }: { current: Page }) {
  const isLibrary = current === "library";
  return (
    <nav aria-label="Site">
      <a
        href={isLibrary ? "mock-learn.html" : "mock-showcase.html"}
        className="flex h-9 items-center gap-2 border border-rule bg-paper px-3 text-sm font-semibold whitespace-nowrap text-ink no-underline hover:border-accent hover:text-accent"
      >
        {isLibrary ? null : <Arrow isBack />}
        {isLibrary ? "Learn about color" : "Back to the library"}
        {isLibrary ? <Arrow /> : null}
      </a>
    </nav>
  );
}

function Arrow({ isBack = false }: { isBack?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`h-4 w-4 flex-none ${isBack ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

function Install() {
  return (
    <div className="flex items-center gap-4 bg-code px-3 py-2 text-zone-10">
      <code className="font-mono text-sm">{INSTALL}</code>
      <span className="h-5 w-5 flex-none text-zone-7">
        <CopyToClipboard label="install command" value={INSTALL} />
      </span>
    </div>
  );
}

interface SiteHeaderProps {
  current: Page;
  /** What the page is, under the logo. */
  lede: ReactNode;
}

/**
 * Logo and version opposite the page link and theme button, then the lede opposite the install
 * command. On phones the lede, install command, page link and version stack under the logo row.
 */
export function SiteHeader({ current, lede }: SiteHeaderProps) {
  const logo = (
    <a href="mock-showcase.html" className="block">
      <img
        alt="color-box"
        src="colorbox-logo.svg"
        className="logo-light h-7 w-auto md:h-9"
        width="366"
        height="50"
      />
      <img
        alt="color-box"
        src="colorbox-logo-dark.svg"
        className="logo-dark h-7 w-auto md:h-9"
        width="366"
        height="50"
      />
    </a>
  );

  return (
    <header className="border-b border-rule">
      <ControlStrip />
      {/* Two balanced rows: identity and theme, then what it is and how to install it. */}
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-8 gap-y-4 px-5 py-5 md:px-12">
        <div className="flex items-center gap-4">
          {current === "library" ? <h1>{logo}</h1> : logo}
          <span className="hidden border border-rule px-2 py-0.5 font-mono text-xs whitespace-nowrap tabular-nums sm:inline">
            v{VERSION}
          </span>
        </div>
        <div className="flex items-center gap-3 justify-self-end">
          <div className="hidden sm:block">
            <PageSwitch current={current} />
          </div>
          <ThemeToggle />
        </div>
        <p className="col-span-2 max-w-[60ch] text-pretty text-ink-soft lg:col-span-1">
          {lede}
        </p>
        <div className="col-span-2 flex flex-wrap items-center gap-3 lg:col-span-1 lg:justify-self-end">
          <Install />
          {/* On phones the page link and version move here, out of the logo row. */}
          <div className="sm:hidden">
            <PageSwitch current={current} />
          </div>
          <span className="border border-rule px-2 py-0.5 font-mono text-xs whitespace-nowrap tabular-nums sm:hidden">
            v{VERSION}
          </span>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 flex flex-col gap-2 border-t border-rule px-5 py-6 text-sm text-ink-soft md:px-12">
      <p>
        <strong className="font-semibold text-ink">Design mock</strong> for
        review (two-page plan, task 4). Copy marked draft is unchecked and not
        approved.
      </p>
    </footer>
  );
}
