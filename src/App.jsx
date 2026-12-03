// App.jsx: my portfolio page.
// main.jsx imports App from this file and shows it on the screen.

//  PART 1: IMPORTS (bring things into this file)
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";  // Navigate = send the user to another page
import Home from "./Home";              // bring in my Home page (src/Home.jsx)
import About from "./About";            // bring in my About page (src/About.jsx)
import Portfolio from "./Portfolio";    // bring in my Portfolio page (src/Portfolio.jsx)
import Navbar from "./components/Navbar";   // my menu
import CatFactGame from "./components/CatFactGame";   // my API minigame (src/components/CatFactGame.jsx)
import Register from "./components/Register";         // registration page (Lesson R6)
import Login from "./components/Login";               // login page (Lesson R6)

// ===== PROTECT THE GAME PAGE =====
// Logged in (Login.jsx saved "isLoggedIn" = "true")? → show the game.  Not logged in? → go to /login.
function ProtectedGame() {
  if (localStorage.getItem("isLoggedIn") === "true") {
    return <CatFactGame />;
  }
  return <Navigate to="/login" />;
}

//  PART 2: THE COMPONENT
// ProjectCard now lives in components/ProjectCard.jsx. App uses it 3 times below.
function App() {                                          // the whole site
  // BrowserRouter = turns the router on
  // Routes        = box for all the page rules
  // Route         = one rule: address (path) → page (element)
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/game" element={<ProtectedGame />} />   {/* only after login */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

// ===== PART 3: EXPORT =====
export default App;                                     // send App out so main.jsx can import and show it
