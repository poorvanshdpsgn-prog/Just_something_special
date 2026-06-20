import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Message from "./components/Message";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <Message />
    </>
  );
}

export default App;