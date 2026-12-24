import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'

const films = [
  {
    title: 'Training operations overview',
    text: 'A short film placeholder for the pilot-to-production workflow.',
  },
  {
    title: 'Evaluation lab walkthrough',
    text: 'A placeholder for scoring, red-team review, and release gates.',
  },
]

export default function Movies() {
  const { tx } = useLang()

  return (
    <>
      <PageHero title={tx('page.movies')} crumbs={[{ label: tx('page.movies') }]} />
      <div className="page-body">
        <div className="wrap movie-grid">
          {films.map((film, index) => (
            <article className="movie-card" key={film.title}>
              <div className={`thumb t${index + 3}${index === 0 ? ' thumb--movie' : ''}${index === 1 ? ' thumb--movie-2' : ''}`} />
              <div className="card-body">
                <h3>{film.title}</h3>
                <p>{film.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
