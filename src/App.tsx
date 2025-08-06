
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './components/Footer'
import Favourites from './pages/Favourites'
import ViewRecipe from './pages/ViewRecipe'

function App() {


  return (
    <>
      <div className='flex flex-col min-h-screen '>
        <Header />
     
      <main className='flex-grow'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/favourite' element={<Favourites />} />
          <Route path='/recipe/:id' element={<ViewRecipe />} />
        </Routes>
      </main>
      <Footer />
       </div>
    </>
  )
}

export default App
