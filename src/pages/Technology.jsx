import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'

const rows = [
  ['Guideline clarity', '◎', '△', '○'],
  ['Reviewer agreement', '◎', '△', '○'],
  ['Edge-case coverage', '◎', '×', '△'],
  ['Auditability', '◎', '△', '○'],
  ['Tooling fit', '◎', '×', '△'],
  ['Launch readiness', '◎', '△', '○'],
]

export default function Technology() {
  const { tx } = useLang()

  return (
    <>
      <PageHero title={tx('page.technology')} crumbs={[{ label: tx('page.technology') }]} />
      <div className="page-body">
        <div className="wrap">
          <p className="eyebrow">{tx('index')}</p>
          <div className="index-nav">
            <a href="#method">Our method</a>
            <a href="#quality">Quality design</a>
            <a href="#compare">Comparison</a>
            <a href="#effect">Delivery effect</a>
          </div>

          <section className="block" id="method">
            <p className="eyebrow">Our Technology</p>
            <h2>Change the default of training data by designing the operation.</h2>
            <div className="prose">
              <p>
                Model development has accelerated, while training-data work is still often treated as informal labor. If volume grows before the guideline is stable, disagreement, rework, and weak evaluation remain.
              </p>
              <p>
                SprentAI breaks expert judgment into a rubric, gold set, and review procedure, then rebuilds that procedure in software so the same decision can be repeated.
              </p>
            </div>
          </section>

          <section className="block" id="quality">
            <p className="eyebrow">Quality</p>
            <h2>Quality lives in the design, more than in headcount.</h2>
            <table className="table">
              <tbody>
                <tr>
                  <th>Guideline / rubric</th>
                  <td>Core of quality (~40%)</td>
                </tr>
                <tr>
                  <th>Tooling / interface</th>
                  <td>Decision repeatability (~25%)</td>
                </tr>
                <tr>
                  <th>Calibration / audit</th>
                  <td>Variance control (~25%)</td>
                </tr>
                <tr>
                  <th>Staffing model</th>
                  <td>Sustained delivery (~10%)</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="block" id="compare">
            <p className="eyebrow">Comparison</p>
            <h2>Operating model comparison</h2>
            <div className="compare">
              <table className="table">
                <thead>
                  <tr>
                    <th></th>
                    <th>SprentAI</th>
                    <th>Ad-hoc vendor</th>
                    <th>In-house only</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="block" id="effect">
            <p className="eyebrow">Effect</p>
            <h2>What changes after adoption</h2>
            <div className="split">
              <article>
                <h3>Stable quality</h3>
                <p>Reviews follow one standard, even when individual experience differs.</p>
              </article>
              <article>
                <h3>Faster launch prep</h3>
                <p>The pilot locks the spec, so production transfer creates less rework.</p>
              </article>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
