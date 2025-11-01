import Navbar from '../src/controller/Navbar/Navbar';
import './App.css'
import Banner from '../src/controller/Banner/Banner';
import Cart from './controller/Product/Cart';
import Skills from './controller/Skills/Skills';
import Contact from './controller/Contact/Contact';

function App() {
  return (
    <div>
      <Navbar/>
      <Banner/>
      <Cart/>
      <Skills/>
      <Contact/>
    </div>
  )
}

export default App
