import './css/App.css';
import Favorites from "./pages/Favorites";
import Home from "./pages/Home.jsx";
import {Routes, Route} from "react-router-dom";
import { MovieProvider } from './context/MovieContext.jsx';
import NavBar from "./components/NavBar";
// import MovieCard from "./components/MovieCard";

function App() {
  return (
    <MovieProvider>      
        
        <NavBar/>

        <main className="main-content"> 
    
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/favorites" element={<Favorites />}/>
          </Routes>
    
        </main>
    
    </MovieProvider>
  );
}

export default App
