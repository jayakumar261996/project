import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Watch from "./pages/Watch"
import Prayer, { PrayerDetail } from "./pages/Prayer"
import Sponsor from "./pages/Sponsor"
import { siteData } from "./config/siteData"

const routeComponents = {
  Home,
  About,
  Contact,
  Watch,
  Prayer,
  PrayerDetail,
  Sponsor,
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="min-h-screen pt-24 bg-[var(--surface-alt)]">
        <Routes>
          {siteData.routes.map((route) => {
            const Component = routeComponents[route.component as keyof typeof routeComponents]
            return Component ? (
              <Route key={route.path} path={route.path} element={<Component />} />
            ) : null
          })}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
