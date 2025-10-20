import Footer from '../components/Footer'
import HeaderNav from '../components/Navbar'
import Hero from '../components/Hero'
import SystemCards from '../components/SystemCards'
import InstructionsBanner from '../components/Banner'


const HomePage = () => {
    
    return (<div>
        <HeaderNav />

        <div id="app">
            <Hero />
        </div>

        <div id="sistemas">
            <SystemCards />
        </div>

        <div id="como-funciona">
            <InstructionsBanner />
        </div>

        <Footer />
    </div>)
}
export default HomePage