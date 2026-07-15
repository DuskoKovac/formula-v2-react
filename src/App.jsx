
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router'
import Drivers from './pages/Drivers'
import Teams from './pages/Teams'
import Races from './pages/Races'
import SmallCardView from './pages/SmallCardView'
import BigCardView from './pages/BigCardView'

function App() {


  return (
    <>

      < BrowserRouter >
        <nav>
          <Link to="/drivers">Drivers</Link>
          <Link to="/teams">Teams</Link>
          <Link to="/races" >Races</Link>
          <Link to="/smallCardView" >SmallCardView</Link>
          <Link to="/bigCardView" >BigCardView</Link>
        </nav>
        <Routes>
          <Route path="/drivers" element={<Drivers />}></Route>
          <Route path="/teams" element={<Teams />}></Route>
          <Route path="/races" element={<Races />}></Route>
          <Route path="/smallCardView" element={<SmallCardView />}></Route>
          <Route path="/bigCardView" element={<BigCardView />}></Route>
        </Routes>
      </BrowserRouter >
    </>

  )
}

export default App
