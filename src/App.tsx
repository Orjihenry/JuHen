import type { ReactElement } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { Estimate } from './pages/Estimate'
import { FaqPage } from './pages/FaqPage'
import { HomePage } from './pages/HomePage'
import { CookiesPage } from './pages/CookiesPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { ServicesPage } from './pages/ServicesPage'
import { TermsPage } from './pages/TermsPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { pagePaths, type PagePath } from './pagePaths'
import './App.css'

const pages: Record<PagePath, ReactElement> = {
  '/': <HomePage />,
  '/about': <AboutPage />,
  '/services': <ServicesPage />,
  '/contact': <ContactPage />,
  '/faq': <FaqPage />,
  '/privacy': <PrivacyPage />,
  '/cookies': <CookiesPage />,
  '/terms': <TermsPage />,
  '/estimate': <Estimate />,
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {pagePaths.map((path) => (
            <Route key={path} path={path} element={pages[path]} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
