import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'

const steps = [
  {
    title: 'Inquiry',
    text: 'Share the model goal, data type, volume, security needs, and current pain.',
  },
  {
    title: 'Scoping call',
    text: 'We confirm the pilot slice, success criteria, and sample handling rules.',
  },
  {
    title: 'Free pilot',
    text: 'We write the first rubric, process a limited sample, and return labeled output plus a short quality note.',
  },
  {
    title: 'Estimate',
    text: 'If the pilot is accepted, we quote production volume, review depth, and any software work.',
  },
  {
    title: 'Build and operate',
    text: 'Tools, staffing, calibration, and audit loops are set up for continuous delivery.',
  },
  {
    title: 'Support',
    text: 'After launch we monitor drift, refresh gold sets, and adjust the workflow as the product changes.',
  },
]

export default function Flow() {
  const { tx } = useLang()

  return (
    <>
      <PageHero title={tx('page.flow')} crumbs={[{ label: tx('page.flow') }]} />
      <div className="page-body">
        <div className="wrap">
          <p className="lead">
            We recommend judging the work on real samples before a full production commitment.
          </p>
          <div className="flow-list" style={{ marginTop: 36 }}>
            {steps.map((step, index) => (
              <article className="flow-item" key={step.title}>
                <div className="num">{String(index + 1).padStart(2, '0')}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
