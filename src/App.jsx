
import { Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './components/Home'
import Intactive from './components/Intactive'

const App = () => {
  return (
    <>
    <header>
      <Nav/>
    </header>
    <main>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/intactive' element={<Intactive/>}/>
     </Routes>
    </main>
    
    
    </>
  )
}

export default App