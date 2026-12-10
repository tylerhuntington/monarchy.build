import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Diamond,
  MessageSquare,
  GitBranch,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { RoyaltyDemo } from "@/components/royalty-demo";
import { CopyButton } from "@/components/copy-button";
import { Crown } from "@/components/brand";
const clone = "git clone https://github.com/tylerhuntington/monarchy.git";
export default function Home() {
  return (
    <>
      <main id="main">
        <section className="hero page-width" aria-labelledby="hero-heading">
          <div className="hero-artwork">
            <Image
              src="/og.png"
              width={1254}
              height={1254}
              alt="Keep calm and DM the Queen. A white Crown and lettering on a red poster."
              priority
              className="hero-poster"
            />
          </div>
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <Crown size={14} />
              Royal orchestration for coding agents
            </div>
            <h1 id="hero-heading">One thread to rule them all.</h1>
            <p className="hero-description">
              Let the Crown rule the vibes.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/docs/quickstart/">
                Get started <ArrowRight size={16} />
              </Link>
              <a
                className="button button-secondary"
                href="https://github.com/tylerhuntington/monarchy"
              >
                Explore the source <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>
        <section
          className="royalty-section page-width"
          aria-labelledby="royalty-heading"
        >
          <div className="section-kicker" id="court-heading">
            <span id="royalty-heading">
              A little hierarchy. A lot less context switching.
            </span>
            <span className="mono subtle">YOUR FLEET AT WORK</span>
          </div>
          <RoyaltyDemo />
        </section>
        <section
          className="principles page-width"
          aria-label="How Monarchy helps"
        >
          <article>
            <MessageSquare size={20} />
            <h2>
              One conversation.
              <br /> The whole picture.
            </h2>
            <p>
              Ask for a fix. Check on a feature. Change your mind. It all goes
              to the Queen, so you can stop carrying messages between agents.
            </p>
            <Link href="/docs/how-it-works/">
              Meet the Royalty <ArrowRight size={14} />
            </Link>
          </article>
          <article>
            <GitBranch size={20} />
            <h2>
              Delegate the work.
              <br /> Keep the decisions.
            </h2>
            <p>
              The Queen’s assistant, the Emissary, handles assignments, follow-ups,
              and reviews. Your 00-Agents do the work. You make the calls that
              need your judgment.
            </p>
            <Link href="/docs/skills/">
              See the skills <ArrowRight size={14} />
            </Link>
          </article>
          <article>
            <RotateCcw size={20} />
            <h2>
              New session.
              <br /> Same fleet.
            </h2>
            <p>
              When the Queen needs a fresh session, the Emissary arranges the
              handoff. The next Queen checks what’s done and what’s still open,
              so you can skip the recap.
            </p>
            <Link href="/docs/succession/">
              Passing the Crown <ArrowRight size={14} />
            </Link>
          </article>
        </section>
        <section className="under-hood page-width">
          <div className="under-hood-copy">
            <h2>See what your agents are working on.</h2>
            <p>
              The journal shows who’s working on each task, which decisions need
              your input, and what changed when the work was done.
            </p>
            <Link className="text-link" href="/docs/runtime/">
              How the journal works <ArrowRight size={15} />
            </Link>
          </div>
          <div className="journal-preview">
            <div className="terminal-title">
              <Terminal size={15} />
              <span>YOUR FLEET’S WORKING RECORD</span>
              <span className="example-label">Example</span>
            </div>
            <div className="journal-row">
              <span className="journal-symbol">↳</span>
              <div>
                <strong>Assignment</strong>
                <span>00-tests · reproduce the failing case</span>
              </div>
              <span className="journal-tag">scoped</span>
            </div>
            <div className="journal-row">
              <Diamond
                className="journal-symbol"
                size="0.7em"
                aria-hidden="true"
                focusable="false"
              />
              <div>
                <strong>Decision</strong>
                <span>A change in scope needs your call</span>
              </div>
              <span className="journal-tag">to Queen</span>
            </div>
            <div className="journal-row">
              <Check
                className="journal-symbol"
                size="0.7em"
                aria-hidden="true"
                focusable="false"
              />
              <div>
                <strong>Outcome</strong>
                <span>What changed, what passed, and the proof</span>
              </div>
              <span className="journal-tag">verified</span>
            </div>
            <div className="journal-foot">
              An explicit Python + SQLite runtime. No hidden daemon.
            </div>
          </div>
        </section>
        <section className="start-section page-width">
          <div>
            <span className="eyebrow">YOUR MOVE</span>
            <h2>
              Every fleet
              <br /> starts somewhere.
            </h2>
            <p>Start with one project and one task. Build from there.</p>
            <Link className="button button-primary" href="/docs/quickstart/">
              Read the quickstart <ArrowRight size={16} />
            </Link>
          </div>
          <div className="start-code">
            <div className="clone-command">
              <span aria-hidden="true">$</span>
              <code>{clone}</code>
              <CopyButton text={clone} label="Copy clone command" />
            </div>
            <p>
              Instructions first. Runtime when you’re ready.
              <br />{" "}
              <Link href="/docs/limits/">
                Read what’s supported today <ArrowUpRight size={13} />
              </Link>
            </p>
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <Link className="brand" href="/">
          <Crown size={20} />
          <span>monarchy</span>
        </Link>
        <p>Keep calm and DM the Queen.</p>
        <div>
          <Link href="/docs/">Docs</Link>
          <a href="https://github.com/tylerhuntington/monarchy">GitHub ↗</a>
        </div>
      </footer>
    </>
  );
}
