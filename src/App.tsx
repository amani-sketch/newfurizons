import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "./components/Home";
import { About } from "./components/About";
import { Navbar } from "./components/Navbar";
import { Registration } from "./components/Registration";
import { Hotel } from "./components/Hotel";
import { Events } from "./components/Events";
import { Footer } from "./components/Footer";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <div id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/hotel" element={<Hotel />} />
          <Route path="/events" element={<Events />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
