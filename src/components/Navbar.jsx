import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Father's Day ❤️
      </div>

      <ul>
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#timeline">Journey</a></li>
        <li><a href="#message">Letter</a></li>
      </ul>
    </nav>
  );
}