import { AnimatePresence, MotionConfig } from 'motion/react'
import { useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Loader } from './components/layout/Loader'
import { Navbar } from './components/layout/Navbar'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { Background } from './components/ui/Background'
import { Cursor } from './components/ui/Cursor'
import { Home } from './pages/Home'

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    // reducedMotion="user" turns animations off for visitors who ask their OS for less motion
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader key="loader" onDone={() => setLoading(false)} />}</AnimatePresence>
      <ScrollProgress />
      <Background />
      <Cursor />
      <Navbar />
      <Home />
      <Footer />
    </MotionConfig>
  )
}
