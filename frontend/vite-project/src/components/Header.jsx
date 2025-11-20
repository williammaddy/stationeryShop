import { BrowserRouter, Link } from "react-router-dom";

export default function Header(cartItem){
    return(
        <>
{/* Header */}
      
     <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
  <div className="container">
    {/* Logo / Brand */}
    <a className="navbar-brand fw-bold fs-3 d-flex align-items-center" href="/">
      <span className="me-2">🛒</span> OM
    </a>

    {/* Toggler */}
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Links */}
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <a className="nav-link active fw-semibold px-3" href="/">
            Home
          </a>
        </li>
       
        <li className="nav-item">
          <a className="nav-link fw-semibold px-3" href="/contact">
            Contact
          </a>
        </li>
        <li className="nav-item">
          <a className="btn btn-warning fw-semibold ms-lg-3 px-3 py-1" href="/cart">
            🛍️{cartItem.length}
          </a>
        </li>
       
      </ul>
    </div>
  </div>
</nav>
</>
    )
}