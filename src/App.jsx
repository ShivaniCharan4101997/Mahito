import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";

gsap.registerPlugin(useGSAP);



const App = () => {
// const container = useRef();

useGSAP(()=>{

})

  return (
    <main>
      <Navbar />
        <Hero/>
        <div className="h-dvh bg-black"></div>
    </main>
  )
}

export default App
