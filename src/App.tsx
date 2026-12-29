import { useEffect, useState } from 'react'
import { Routes, Route, useLocation, Navigate, useParams } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import ServicePage from './pages/ServicePage'
import ServicesIndexPage from './pages/ServicesIndexPage'
import NewsPage from './pages/NewsPage'
import NewsDetailPage from './pages/NewsDetailPage'
import PortfolioDetailPage from './pages/PortfolioDetailPage'
import PortfolioPage from './pages/PortfolioPage'
import RecreoPage from './pages/RecreoPage'
import RecreoDetailPage from './pages/RecreoDetailPage'
import OrigenPage from './pages/OrigenPage'
import ContactoPage from './pages/ContactoPage'
import RedesPage from './pages/RedesPage'
import ExpatsPage from './pages/ExpatsPage'
import KitsIaPage from './pages/KitsIaPage'
import PrivacyPage from './pages/PrivacyPage'
import NotFoundPage from './pages/NotFoundPage'
import Footer from './components/Footer'
import { initApp } from './services/api'

// Ancienne URL du service Marketing y Diseno (slug renomme en design-marketing le 2026-12-01)
function LegacyServiceRedirect() {
  const { subServiceSlug } = useParams()
  return <Navigate to={`/servicios/design-marketing${subServiceSlug ? `/${subServiceSlug}` : ''}`} replace />
}

function App() {
  const [activeLang, setActiveLang] = useState('ES')
  const location = useLocation()

  useEffect(() => {
    initApp();
  }, []);

  // Handle hash scroll
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-iaya-bg text-white selection:bg-iaya-ocre selection:text-white">
      <Navbar activeLang={activeLang} setActiveLang={setActiveLang} />

      <main className="relative">
        <Routes>
          <Route path="/" element={<HomePage activeLang={activeLang} />} />
          <Route path="/servicios" element={<ServicesIndexPage activeLang={activeLang} />} />
          <Route path="/servicios/strategie-ia-innovation" element={<LegacyServiceRedirect />} />
          <Route path="/servicios/strategie-ia-innovation/:subServiceSlug" element={<LegacyServiceRedirect />} />
          <Route path="/servicios/:serviceSlug" element={<ServicePage activeLang={activeLang} />} />
          <Route path="/servicios/:serviceSlug/:subServiceSlug" element={<ServicePage activeLang={activeLang} />} />
          <Route path="/noticias" element={<NewsPage activeLang={activeLang} />} />
          <Route path="/noticias/:slug" element={<NewsDetailPage activeLang={activeLang} />} />
          <Route path="/portafolio" element={<PortfolioPage activeLang={activeLang} />} />
          <Route path="/portafolio/:slug" element={<PortfolioDetailPage activeLang={activeLang} />} />
          <Route path="/recreo" element={<RecreoPage activeLang={activeLang} />} />
          <Route path="/recreo/:slug" element={<RecreoDetailPage activeLang={activeLang} />} />
          <Route path="/origen" element={<OrigenPage activeLang={activeLang} />} />
          <Route path="/contacto" element={<ContactoPage activeLang={activeLang} />} />
          <Route path="/redes" element={<RedesPage activeLang={activeLang} />} />
          <Route path="/social" element={<Navigate to="/redes" replace />} />
          <Route path="/expats" element={<ExpatsPage />} />
          <Route path="/kits-ia" element={<KitsIaPage activeLang={activeLang} />} />
          <Route path="/privacidad" element={<PrivacyPage activeLang={activeLang} />} />
          <Route path="*" element={<NotFoundPage activeLang={activeLang} />} />
        </Routes>

        <Footer activeLang={activeLang} />
      </main>
    </div>
  )
}

export default App
