import { useEffect, useMemo, useState } from 'react'
// import DaisyNav from './components/Daisy/DaisyNav'
// import Footer from './assets/components/Daisy/Footer'
// import Hero from './assets/components/Daisy/Hero'
import NavBar from './components/NabBar/NavBar'
import './App.css'

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])


  const themes = useMemo(() => [
    'light', 'dark', 'cupcake', 'bumblebee', 'emerald', 'corporate',
    'synthwave', 'retro', 'cyberpunk', 'valentine', 'halloween', 'garden',
    'forest', 'aqua', 'lofi', 'pastel', 'fantasy', 'black', 'luxury',
    'dracula', 'cmyk', 'autumn', 'business', 'acid', 'lemonade', 'winter',
    'dim', 'nord', 'sunset', 'caramellatte', 'abyss', 'silk'
  ], []);
  const currentIndex = themes.indexOf(theme);
  const nextIndex = (currentIndex + 1) % themes.length;
  const nextTheme = themes[nextIndex];
  const handleTheme = () => {
    setTheme(themes[nextIndex]);
  }

  return (
    <div className='min-h-screen flex flex-col'>
      <main className='grow'>
        {/* <DaisyNav handleTheme={handleTheme}></DaisyNav> */}
        {/*  <Hero handleTheme={handleTheme}></Hero> */}
        <NavBar handleTheme={handleTheme} nextTheme={nextTheme}></NavBar>
        {/* <h1 className='font-bold w-full mx-auto'>Current Theme: {theme.charAt(0).toUpperCase() + theme.slice(1)}</h1> */}
      </main>
      {/* <Footer></Footer> */}
      <a href="./" className="btn btn-primary" onClick={() => setTheme('light')}>Reset Theme</a>
    </div>
  )
}

export default App
