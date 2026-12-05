import Auth from "./pages/Auth"
import Checkout from "./pages/Checkout"
import Home from "./pages/Home"
import ContactUs from "./pages/Contactus"
import PageNotFound from "./pages/Notfound"
import {Route, Routes} from   "react-router-dom"
import Navbar from "./components/Navbar"
import './App.css'



function App() {

  return (
    <AuthProvider>
    <div class="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/auth" element={<Auth />}/>
        <Route path="/contact-us" element={<ContactUs />}/>
        <Route path="/checkout" element={<Checkout />}/>
        <Route path="*"  element={<PageNotFound />} />
      </Routes>
    </div>
    </AuthProvider>
  )
}

export default App
