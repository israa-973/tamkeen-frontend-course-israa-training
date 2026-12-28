import NavigationBar from '../components/NavigationBar'
import Footer from '../components/Footer'
import { Container } from '../components/UI/Container'

const LoginLayout = (  {children} ) => {
  return (
    <>
        <header>
            <NavigationBar />
        </header>
        <main>
            <Container>
            <div className='grid grid-cols-1 md:grid-cols-2'>
                
                    <div>
                        Left content
                    </div>
                    <div>
                        {children}
                    </div>
                
            </div>
            </Container>
        </main>
        <footer>
            <Footer />
        </footer>
    </>
  )
}

export default LoginLayout