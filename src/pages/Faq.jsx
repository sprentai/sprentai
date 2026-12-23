import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'

const faqs = [
  {
    q: 'What kinds of AI training work can you take on?',
    a: 'Language, vision, speech, documents, code, and agent evaluation. We start with a pilot on your real samples.',
  },
  {
    q: 'Can you also build the software around the training workflow?',
    a: 'Yes. Annotation consoles, review queues, evaluation harnesses, and internal tools are part of the same delivery team.',
  },
  {
    q: 'How long does a typical engagement take?',
    a: 'A pilot can start in days. Production operations depend on volume, security review, and guideline complexity.',
  },
  {
    q: 'How is pricing decided?',
    a: 'By task design, review depth, volume, and whether custom software is required. We quote after the pilot scope is clear.',
  },
  {
    q: 'Can you work under NDA and private data controls?',
    a: 'Yes. Confidential projects can run under NDA, restricted access, and client-approved environments.',
  },
]

export default function Faq() {
  const { tx } = useLang()
  const [open, setOpen] = useState(0)

  return (
    <>
      <PageHero title={tx('page.faq')} crumbs={[{ label: tx('page.faq') }]} />
      <div className="page-body">
        <div className="wrap">
          {faqs.map((item, index) => (
            <article className="faq-item" key={item.q}>
              <button type="button" onClick={() => setOpen(open === index ? -1 : index)}>
                Q {item.q}
              </button>
              {open === index && <p>{item.a}</p>}
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
