import React, { useState } from "react";
import logo from '../../assets/imges/nav/logo.png'
import styles from "./NavBar.module.css";

// import { Link } from 'react-router-dom'
export default function NavBar() {
   let [isOpen, setIsOpen] = useState(false);
   return (
      <>
         <nav className="navbar navbar-expand-lg navbar-light ">
            <div className="container-fluid">
               <a className="navbar-brand" href="#">
                  <img src={logo} alt="logo" />
               </a>

               <button className="navbar-toggler" type="button" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation">
                  <span className="navbar-toggler-icon"></span>
               </button>

               <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
                  <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                     <li className="nav-item">
                        <a className="nav-link active" href="#">
                           Become a rental
                        </a>
                     </li>
                     <li className="nav-item">
                        <a className="nav-link" href="#">
                           Rental deals
                        </a>
                     </li>

                     <li className="nav-item">
                        <a className="nav-link" href="#">
                           How it work
                        </a>
                     </li>

                     <li className="nav-item">
                        <a className="nav-link" href="#">
                           Why choose us
                        </a>
                     </li>
                  </ul>
                  <div className="d-flex flex-column flex-lg-row gap-2">
                     <button className="btn">Sign In</button>
                     <button className="btn btn-primary">Sign Up</button>
                  </div>
               </div>
            </div>
         </nav>
      </>
   );
}
