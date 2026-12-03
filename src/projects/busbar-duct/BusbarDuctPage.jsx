import { Link } from "react-router-dom";

import clauseDetail from "../../assets/busbar-duct/clause-detail.jpg";
import workbench from "../../assets/busbar-duct/workbench-mv.jpg";
import { getProjectBySlug } from "../../catalog/projects";
import { PageShell } from "../../components/PageShell";
import { StatusBadge } from "../../components/StatusBadge";
import {
  BUSBAR_DUCT_TOOL_URL,
  busbarDuctAssumptions,
  busbarDuctDemonstrates,
  busbarDuctDoesNotDemonstrate,
  busbarDuctFindings,
  busbarDuctLimitations,
  busbarDuctMethodSteps,
  busbarDuctMetrics,
  busbarDuctReferences,
} from "../../content/busbarDuct";
import { useDocumentMeta } from "../../hooks/useDocumentMeta";
import "./busbar-duct.css";

const project = getProjectBySlug("busbar-duct");

function Metric({ label, note, value }) {
  return (
    <div className="busbar-metric">
      <dt>{label}</dt>
      <dd>
        <strong>{value}</strong>
        <small>{note}</small>
      </dd>
    </div>
  );
}

function Disclosure({ children, id, title }) {
  return (
    <details className="busbar-disclosure" id={id}>
      <summary>
        <h3>{title}</h3>
      </summary>
      <div className="busbar-disclosure__body">{children}</div>
    </details>
  );
}

function ExternalLink({ children, className, href }) {
  return (
    <a className={className} href={href} rel="noopener noreferrer" target="_blank">
      {children} <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function BusbarDuctPage() {
  useDocumentMeta({
    canonicalPath: "/projects/busbar-duct",
    description:
      "A traceable calculator for the thermal and short-circuit checks of busbar ducts and switchgear busbars, built from a third-party calculation report and IEC 60865-1.",
    title: "Busbar Duct Calculator",
  });

  return (
    <PageShell>
      <main className="busbar-page" id="main-content" tabIndex={-1}>
        <header className="busbar-hero">
          <nav aria-label="Breadcrumb" className="busbar-breadcrumb">
            <Link to="/#projects">Projects</Link>
            <span aria-hidden="true">/</span>
            <span>Busbar Duct Calculator</span>
          </nav>

          <div className="busbar-hero__grid">
            <div className="busbar-hero__copy">
              <p className="eyebrow">Engineering calculation case study</p>
              <h1>
                Busbar Duct Calculator
                <em>Auditable busbar checks.</em>
              </h1>
              <div className="busbar-hero__status">
                <StatusBadge status={project.status} />
                <span>Running, with provisional IEC parameters</span>
              </div>
              <p className="busbar-hero__lede">
                A browser calculator for the thermal and short-circuit checks of
                busbar ducts and switchgear busbars, from 480 V to 36 kV. It
                started as a rebuild of a third-party calculation report and
                runs that report's method side by side with IEC 60865-1.
              </p>
            </div>

            <dl aria-label="Busbar Duct Calculator facts" className="busbar-hero__facts">
              <div>
                <dt>Method</dt>
                <dd>IEC 60865-1 and MV design guide</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>LV ducts and MV busbars to 36 kV</dd>
              </div>
              <div>
                <dt>Evidence</dt>
                <dd>2 reference cases / 28 tests</dd>
              </div>
              <div>
                <dt>Execution</dt>
                <dd>In-browser</dd>
              </div>
            </dl>
          </div>

          <aside className="busbar-claim" role="note">
            <strong>Evidence boundary.</strong>
            <span>
              Experimental software, not a certified engineering tool. Its
              results support, and do not replace, the review and signature of
              a responsible engineer.
            </span>
          </aside>
        </header>

        <nav aria-label="On this page" className="busbar-index">
          <a href="#overview">Overview</a>
          <a href="#method">Method</a>
          <a href="#validation">Validation</a>
          <a href="#findings">Findings</a>
          <a href="#boundaries">Boundaries</a>
          <a href="#references">References</a>
        </nav>

        <section
          aria-labelledby="busbar-overview-title"
          className="busbar-section busbar-overview"
          id="overview"
        >
          <div className="busbar-section__heading">
            <div>
              <p className="eyebrow">The question</p>
              <h2 id="busbar-overview-title">Can a calculation report defend every number?</h2>
            </div>
            <div>
              <p>
                Busbar calculation reports go to clients who check them line by
                line. The starting point was a third-party report for a 0.48 kV
                busbar duct: could its method be rebuilt so that each value
                opens down to the formula, the substituted values and the
                source, and would a second criterion expose anything?
              </p>
              <p>
                The calculator answers both. Its workbench keeps the inputs, the
                numbered checks and the selected clause on one screen, with the
                verdict and the governing check always in view.
              </p>
            </div>
          </div>

          <figure className="busbar-figure busbar-figure--panoramic">
            <div aria-hidden="true" className="busbar-figure__topline">
              <span>Calculation workbench</span>
              <span>MV example, IEC method</span>
            </div>
            <img
              alt="The calculator workbench for a 13.8 kV switchgear busbar: inputs on the left, numbered checks with utilization bars in the centre, and the selected clause with both methods side by side on the right."
              decoding="async"
              fetchPriority="high"
              src={workbench}
            />
            <figcaption>
              <span>
                Inputs, numbered checks with utilization, and the selected
                clause with both methods compared. The interface is
                available in English and Portuguese.
              </span>
              <span>13.8 kV example, 2,500 A / 31.5 kA</span>
            </figcaption>
          </figure>
        </section>

        <section
          aria-labelledby="busbar-method-title"
          className="busbar-section"
          id="method"
        >
          <div className="busbar-section__heading">
            <div>
              <p className="eyebrow">Two methods, one engine</p>
              <h2 id="busbar-method-title">From a report to a tested calculation.</h2>
            </div>
            <p>
              The engine is plain TypeScript, independent of the interface.
              Each result carries its equation, substitution, unit, source and
              a provisional flag, and the same object feeds the screen and the
              issued report.
            </p>
          </div>

          <ol className="busbar-steps">
            {busbarDuctMethodSteps.map((step) => (
              <li key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>

          <div className="busbar-figure-pair">
            <aside className="busbar-evidence-note" role="note">
              <strong>Medium voltage.</strong>
              <p>
                The engine was extended from LV ducts to switchgear busbars up
                to 36 kV with IEC 62271-1 insulation levels, IEC 60071-2 air
                clearances with altitude correction, insulator supports and
                connection temperature limits. When the natural frequency is
                known, the support force factor follows the frequency curve
                instead of the table maximum.
              </p>
            </aside>
            <figure className="busbar-figure">
              <div aria-hidden="true" className="busbar-figure__topline">
                <span>Selected clause</span>
                <span>Air clearance</span>
              </div>
              <img
                alt="Detail of one check: the condition between rules, a table comparing the reference method and IEC 60865-1, and numbered equations with a symbol legend."
                decoding="async"
                loading="lazy"
                src={clauseDetail}
              />
              <figcaption>
                <span>Numbered equations with a symbol legend and both methods compared.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          aria-labelledby="busbar-validation-title"
          className="busbar-section"
          id="validation"
        >
          <div className="busbar-section__heading">
            <div>
              <p className="eyebrow">Validation</p>
              <h2 id="busbar-validation-title">Two cases, encoded as tests.</h2>
            </div>
            <p>
              The third-party LV report and the worked busbar example of a
              published MV design guide are both automated tests. The engine
              reproduces each wherever its arithmetic is sound, and the tests
              pin down every place where it is not.
            </p>
          </div>

          <dl className="busbar-metrics">
            {busbarDuctMetrics.map((metric) => (
              <Metric key={metric.label} {...metric} />
            ))}
          </dl>
        </section>

        <section
          aria-labelledby="busbar-findings-title"
          className="busbar-section"
          id="findings"
        >
          <div className="busbar-section__heading">
            <div>
              <p className="eyebrow">Findings</p>
              <h2 id="busbar-findings-title">Errors that travel between reports.</h2>
            </div>
            <p>
              Several errors in the LV report also appear in the worked example
              of the design guide that such reports are modelled on, which
              suggests they recur across the market. The report itself is not
              named.
            </p>
          </div>

          <table className="busbar-findings">
            <caption>Findings from the two reference cases</caption>
            <thead>
              <tr>
                <th scope="col">Finding</th>
                <th scope="col">Where</th>
                <th scope="col">Effect</th>
              </tr>
            </thead>
            <tbody>
              {busbarDuctFindings.map((item) => (
                <tr key={item.finding}>
                  <th scope="row">{item.finding}</th>
                  <td>{item.source}</td>
                  <td>
                    {item.effect}
                    {item.changesVerdict ? (
                      <span className="busbar-findings__verdict">Changes the verdict</span>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section
          aria-labelledby="busbar-boundaries-title"
          className="busbar-section"
          id="boundaries"
        >
          <div className="busbar-section__heading busbar-section__heading--compact">
            <div>
              <p className="eyebrow">Interpretation</p>
              <h2 id="busbar-boundaries-title">What the calculator can and cannot claim.</h2>
            </div>
          </div>

          <div className="busbar-disclosures">
            <Disclosure id="assumptions" title="Assumptions">
              <ul>
                {busbarDuctAssumptions.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Disclosure>
            <Disclosure id="limitations" title="Limitations">
              <ul>
                {busbarDuctLimitations.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Disclosure>
            <Disclosure id="demonstrates" title="What this demonstrates">
              <ul>
                {busbarDuctDemonstrates.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Disclosure>
            <Disclosure id="does-not-demonstrate" title="What this does not demonstrate">
              <ul>
                {busbarDuctDoesNotDemonstrate.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Disclosure>
          </div>
        </section>

        <section
          aria-labelledby="busbar-references-title"
          className="busbar-section busbar-references"
          id="references"
        >
          <div className="busbar-section__heading">
            <div>
              <p className="eyebrow">Sources</p>
              <h2 id="busbar-references-title">References.</h2>
            </div>
            <p>
              The screenshots show the calculator's own medium-voltage example,
              derived from the published guide. No data from the third-party
              report is shown.
            </p>
          </div>

          <ol className="busbar-reference-list">
            {busbarDuctReferences.map((reference, index) => (
              <li key={reference.href}>
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{reference.title}</h3>
                  <p>{reference.authors}</p>
                  <p>{reference.source}. {reference.detail}</p>
                  <ExternalLink href={reference.href}>{reference.linkLabel}</ExternalLink>
                </div>
              </li>
            ))}
          </ol>

          <div className="busbar-closing">
            <ExternalLink className="button button--primary" href={BUSBAR_DUCT_TOOL_URL}>
              Open the calculator
            </ExternalLink>
            <Link className="button button--secondary" to="/#projects">
              Back to project catalogue <span aria-hidden="true">←</span>
            </Link>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
