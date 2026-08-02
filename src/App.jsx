
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router'
import Home from './pages/Home'
import Drivers from './pages/Drivers'
import Teams from './pages/Teams'
import Races from './pages/Races'
import DriverDetails from './pages/DriverDetails'
import TeamDetails from './pages/TeamDetails'
import RaceDetails from './pages/RaceDetails'
import SmallCardView from './pages/SmallCardView'

import './styles/navbar.css'


function App() {


  return (
    < BrowserRouter >
      <div className="wrapper">
        <nav>
          <div className="navigation">
            <div className="linksDiv">
              <Link to="/" className="homeDiv"><img src="/General/F1_home.jpg" className="homeImage" /></Link>
              <Link to="/drivers">Drivers</Link>
              <Link to="/teams">Teams</Link>
              <Link to="/races" >Races</Link>
              <Link to="/smallCardView" >SmallCardView</Link>

            </div>
          </div>

        </nav>

        <Routes>

          <Route path="/" element={<Home />}></Route>
          <Route path="/drivers" element={<Drivers />}></Route>
          <Route path="/teams" element={<Teams />}></Route>
          <Route path="/races" element={<Races />}></Route>
          <Route path="/smallCardView" element={<SmallCardView />}></Route>
          <Route path="/drivers/details/:driverId" element={<DriverDetails />} />
          <Route path="/races/details/:raceName" element={<RaceDetails />} />
          <Route path="/teams/details/:constructorId" element={<TeamDetails />} />
        </Routes>


      </div>

    </BrowserRouter >


  )
}

export default App
