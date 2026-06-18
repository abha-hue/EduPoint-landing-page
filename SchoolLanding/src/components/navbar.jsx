import "./navbar.css"

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <a href="#home" className="logo">
          EduPoint<span className="logo-accent">.</span>
        </a>
        
        <div className="nav-links">
          <a href="#courses" className="nav-link">Courses</a>
          <a href="#admissions" className="nav-link">Admissions</a>
          <a href="#about" className="nav-link">About Us</a>
        </div>
        
        <button className="primary-btn">Contact Us</button>
      </div>
    </nav>
  )
}

export default Navbar