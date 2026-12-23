import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { company } from '../data/site.js'
import SocialLinks from '../components/SocialLinks.jsx'

export default function Company() {
  const { tx } = useLang()

  return (
    <>
      <PageHero title={tx('page.company')} crumbs={[{ label: tx('page.company') }]} />
      <div className="page-body">
        <div className="wrap">
          <section className="block" id="message">
            <p className="eyebrow">Message</p>
            <h2>A note from the team</h2>
            <div className="prose">
              <p>
                SprentAI began with a simple belief: software development and AI training should be owned as one quality responsibility.
              </p>
              <p>
                Model behavior is decided in the last mile of training data and evaluation. We turn that last mile into work that can be measured and repeated.
              </p>
            </div>
          </section>

          <section className="block" id="about">
            <p className="eyebrow">About us</p>
            <h2>What SprentAI is</h2>
            <div className="prose">
              <p>
                We are a software company that also runs AI training operations: data design, labeling, evaluation, and post-launch improvement.
              </p>
            </div>
          </section>

          <section className="block" id="info">
            <p className="eyebrow">Company info</p>
            <h2>Company information</h2>
            <table className="table">
              <tbody>
                <tr>
                  <th>Name</th>
                  <td>{company.legalName}</td>
                </tr>
                <tr>
                  <th>Address</th>
                  <td>{company.address}</td>
                </tr>
                <tr>
                  <th>TEL</th>
                  <td>{company.phone}</td>
                </tr>
                <tr>
                  <th>MAIL</th>
                  <td>{company.email}</td>
                </tr>
                <tr>
                  <th>Social</th>
                  <td>
                    <SocialLinks />
                  </td>
                </tr>
                <tr>
                  <th>Business</th>
                  <td>Software development, AI training operations, model evaluation, and workflow systems</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="block" id="history">
            <p className="eyebrow">History</p>
            <h2>History</h2>
            <div className="flow-list">
              <article className="flow-item">
                <div className="num">01</div>
                <div>
                  <h3>2024</h3>
                  <p>Started as a software delivery team</p>
                </div>
              </article>
              <article className="flow-item">
                <div className="num">02</div>
                <div>
                  <h3>2025</h3>
                  <p>Opened AI training operations and evaluation work</p>
                </div>
              </article>
              <article className="flow-item">
                <div className="num">03</div>
                <div>
                  <h3>2026</h3>
                  <p>Combined software and training into one delivery line</p>
                </div>
              </article>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
