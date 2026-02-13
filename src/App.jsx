// import React from 'react'
// import { CategoryCard } from './components/CategoryCard'
// import Jumiaheader from './components/jumiaHeroo/Jumiaheader'
// import ContactPage from './pages/contact/ContactPage' 
import NavigatorBar from "./components/navbar/Navigatorbar"
import { Routes, Route } from "react-router-dom"
import Home from "./pages/home/Home"
import About from "./pages/about/about"
import Blog from "./pages/Blog/Blog"
import Services from "./pages/service/Services"
import ContactPage from "./pages/contact/ContactPage" 
import Action from "./pages/action/Action"  


// import { Nav } from 'react-bootstrap'
const App = () => {
  return (
    <>
      <NavigatorBar />
      {/* Define the routes for the application */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/action" element={<Action />} />
      </Routes>
    </>
  )
}
export default App 