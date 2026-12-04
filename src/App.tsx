import { Route, Routes } from 'react-router-dom'
import { Navbar } from '@/shared/layout/navbar'
import { Footer } from '@/shared/layout/footer'
import { ScrollToTop } from '@/shared/scroll-to-top'
import { useSyncTheme } from '@/hooks/use-sync-theme'
import Home from '@/pages/home'
import About from '@/pages/about'
import Projects from '@/pages/projects'
import SideProjects from '@/pages/side-projects'
import Agents from '@/pages/agents'

function App() {
  useSyncTheme()

  return (
    <div className="flex min-h-svh flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/side-projects" element={<SideProjects />} />
          <Route path="/agents" element={<Agents />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
