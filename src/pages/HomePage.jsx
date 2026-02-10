import Hero from '../components/Hero'
import About from '../components/About'
import Menu from '../components/Menu'
import Gallery from '../components/Gallery'
import Hours from '../components/Hours'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const HomePage = () => {
  return (
    <>
      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Hours />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}

export default HomePage
