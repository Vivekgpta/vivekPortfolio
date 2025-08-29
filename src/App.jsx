import { Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar";
import Home from './pages/Home'
import About from './pages/About'
import Project from './pages/Project'
import Achivement from './pages/Achivement'
import Contact from './pages/Contact'
import Test from "./pages/Test";

function App() {
  return (
    // <BrowserRouter>
    //   <Router>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/project" element={<Project />} />
    //     <Route path="/achivement" element={<Achivement />} />
    //     <Route path="/contact" element={<Contact/>}></Route>
    //   </Router>
    // </BrowserRouter>

     
      <Routes>
        <Route path="/text" element={<Test />} />
        {/* <Route path="/about" element={<About />} /> */}
      </Routes>
 
  );
}

export default App;
