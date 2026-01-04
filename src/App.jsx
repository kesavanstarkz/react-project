import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AnimalDetails from "./pages/AnimalDetails";
import Navbar from "./components/Navbar";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.css";

function App() {
    return (
        <ThemeProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/animal/:id" element={<AnimalDetails />} />
                </Routes>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
