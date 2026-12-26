import React from "react";
import "./header.scss";
import logo from '../../assets/logos/logo.svg'
export default function Header() {
  return (
    // <header>
    //   <div class="header-title">
    //     <div class="header-custom-logo">
    //       <img src={logo} alt="logo" />
    //     </div>
    //   </div>
    //   <nav class="header-menu">
    //     <ul>
    //       <li>
    //         <a>Home</a>
    //       </li>
    //       <li>
    //         <a>Lodges</a>
    //       </li>
    //       <li>
    //         <a>Experiences</a>
    //       </li>
    //       <li>
    //         <a>Packages</a>
    //       </li>
    //       <li>
    //         <a>Foundation</a>
    //       </li>
    //       <li>
    //         <a>Shamwari Stories</a>
    //       </li>
    //       <li>
    //         <a>Contact</a>
    //       </li>
    //     </ul>
    //   </nav>
    //   <div class='btn'>
    //     <a>Reserve Now</a>
    //   </div>
    // </header>
    <header>
      <div class='header-title'>
        <div class='logo'>
          <img src={logo} alt="logo"/>
        </div>
      </div>
      <div class='header-menu'>
        <ul>
          <li><a>Home</a></li>
          <li><a>Lodges</a></li>
          <li><a>Experiences</a></li>
          <li><a>Packages</a></li>
          <li><a>Foundation</a></li>
          <li><a>Shamwari Stories</a></li>
          <li><a>Contact</a></li>
        </ul>
      </div>
      <div class='btn'>
        <a>Reserve Now</a>
      </div>
    </header>
  );
}
