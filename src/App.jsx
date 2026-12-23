import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Technology from './pages/Technology.jsx'
import Domains from './pages/Domains.jsx'
import Cases from './pages/Cases.jsx'
import Services from './pages/Services.jsx'
import Movies from './pages/Movies.jsx'
import News, { NewsDetail } from './pages/News.jsx'
import Column, { ColumnDetail } from './pages/Column.jsx'
import Company from './pages/Company.jsx'
import Faq from './pages/Faq.jsx'
import Flow from './pages/Flow.jsx'
import Contact from './pages/Contact.jsx'
import Download from './pages/Download.jsx'
import Privacy from './pages/Privacy.jsx'
import Sitemap from './pages/Sitemap.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/domains" element={<Domains />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/services" element={<Services />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:slug" element={<NewsDetail />} />
        <Route path="/column" element={<Column />} />
        <Route path="/column/:slug" element={<ColumnDetail />} />
        <Route path="/company" element={<Company />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/flow" element={<Flow />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/download" element={<Download />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/sitemap" element={<Sitemap />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
