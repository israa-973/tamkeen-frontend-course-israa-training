import NavigationBar from '../components/NavigationBar'
import Footer from '../components/Footer'

const MainLayout = (  {children} ) => {
  return (
    <>
        <header>
            <NavigationBar />
        </header>
        <main>
            {children}
        </main>
        <footer>
            <Footer />
        </footer>
    </>
  )
}

export default MainLayout