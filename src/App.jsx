import { Routes, Route } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import Nav from "./Components/Nav";
import Index from './Components/Index.jsx'
import { useEffect, useState } from "react";
import Footer from "./Components/Blog/Footer.jsx";

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };
  return (
    <>
      <div className="bg-white dark:bg-black text-black dark:text-white min-h-screen transition">
        <Nav isDark={isDark} toggleTheme={toggleTheme} />
        <Routes>
          <Route path="/" element = {<><Index/></>}/>
        </Routes>
        <Footer/>
      </div>
    </>
  );
}

export default App;
