import ForgotPassword from "./Components/ForgotPassword/ForgotPassword"
import Register from "./Components/Register/Register";
import Login from "./Components/Login/Login";
import Dashboard from "./Components/Dashboard/Dashboard"
import Navbar from "./Components/Navbar/Navbar"
import Footer from "./Components/Footer/Footer"
import Error from "./Components/Error/Error"

import {BrowserRouter as Router, Routes,Route} from "react-router-dom";

function App(){

  return(
    <section className="app">

      <Router>
        {/* <Navbar/> */}
          <Routes>
            <Route path="/" element={<Register/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/resetpassword" element={<ForgotPassword/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/>
            
            <Route path="*" element={<Error/>}/>

          </Routes>
          <Footer />
      </Router>

    </section>
  )

}

export default App