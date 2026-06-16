import { useEffect, useState } from 'react'
// import DaisyNav from './assets/components/Daisy/DaisyNav'
// import Footer from './assets/components/Daisy/Footer'
// import Hero from './assets/components/Daisy/Hero'
import NavBar from './assets/components/NabBar/NavBar'
import './App.css'

function App() {
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])
  // const handleTheme = () => {
  //   setTheme(theme === 'light' ? 'dark' : 'light')
  // }

  return (
    <div className='min-h-screen flex flex-col'>
      <main className='grow'>
        {/* <DaisyNav handleTheme={handleTheme}></DaisyNav>
        <Hero handleTheme={handleTheme}></Hero> */}
        <NavBar></NavBar>
      </main>
      {/* <Footer></Footer> */}
    </div>
  )
}

export default App
