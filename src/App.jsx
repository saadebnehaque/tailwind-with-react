import { useEffect, useMemo, useState } from 'react'
// import DaisyNav from './assets/components/Daisy/DaisyNav'
// import Footer from './assets/components/Daisy/Footer'
// import Hero from './assets/components/Daisy/Hero'
import NavBar from './assets/components/NabBar/NavBar'
import './App.css'

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const handleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : theme === 'dark' ? 'cupcake' : theme === 'cupcake' ? 'bumblebee' : theme === 'bumblebee' ? 'emerald' : theme === 'emerald' ? 'corporate' : theme === 'corporate' ? 'synthwave' : theme === 'synthwave' ? 'retro' : theme === 'retro' ? 'cyberpunk' : theme === 'cyberpunk' ? 'valentine' : theme === 'valentine' ? 'halloween' : theme === "halloween" ? "garden" : theme === 'garden' ? 'forest' : theme === 'forest' ? 'aqua' : theme === 'aqua' ? 'lofi' : theme === 'lofi' ? 'pastel' : theme === 'pastel' ? 'fantasy' : theme === 'fantasy' ? 'black' : theme === 'black' ? 'luxury' : theme === 'luxury' ? 'dracula' : theme === 'dracula' ? 'cmyk' : theme === 'cmyk' ? 'autumn' : theme === 'autumn' ? 'business' : theme === 'business' ? 'acid' : theme === 'acid' ? 'lemonade' : theme === 'lemonade' ? 'winter' : theme === 'winter' ? 'dim' : theme === 'dim' ? 'nord' : theme === 'nord' ? 'sunset' : theme === 'sunset' ? 'caramellatte' : theme === 'caramellatte' ? 'abyss' : theme === 'abyss' ? 'silk' : 'light')
  }
const themes = useMemo(() => [
    'light', 'dark', 'cupcake', 'bumblebee', 'emerald', 'corporate', 
    'synthwave', 'retro', 'cyberpunk', 'valentine', 'halloween', 'garden', 
    'forest', 'aqua', 'lofi', 'pastel', 'fantasy', 'black', 'luxury', 
    'dracula', 'cmyk', 'autumn', 'business', 'acid', 'lemonade', 'winter', 
    'dim', 'nord', 'sunset', 'caramellatte', 'abyss', 'silk'
  ], []);
  return (
    <div className='min-h-screen flex flex-col'>
      <main className='grow'>
        {/* <DaisyNav handleTheme={handleTheme}></DaisyNav>
        <Hero handleTheme={handleTheme}></Hero> */}
        <NavBar handleTheme={handleTheme} theme={theme}></NavBar>
      </main>
      {/* <Footer></Footer> */}
      <a href="./" className="btn btn-primary" >Reset Theme</a>
    </div>
  )
}

export default App
