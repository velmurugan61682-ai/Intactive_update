
import { Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './components/Home'
import Intactive from './components/Intactive'

import Primitive_Values from './components/Primitive_Values'
import Non_Primitive_Values from './components/Non_Primitive_Values'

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
        <Route path='/Primitive_Values' element={<Primitive_Values/>}/>
        <Route path='/Non_Primitive_Values' element={<Non_Primitive_Values/>}/>
     </Routes>
    </main>
    
    
    </>
  )
}

export default App