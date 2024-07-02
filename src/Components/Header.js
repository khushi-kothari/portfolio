import React from "react";
import TypeWriter from "react-typewriter";
import { Typewriter } from "react-simple-typewriter";
import "../styles/global.css";
import logo from "./logo.png";

const Header = ({ data }) => {
  if (data) {
    var name = data.name;
    var occupation = data.occupation;
    var description = data.description;
    var city = data.address.city;
    var networks = data.social.map(function (network) {
      return (
        <li key={network.name}>
          <a href={network.url}>
            <i className={network.className}></i>
          </a>
        </li>
      );
    });
  }

  return (
    <header id="home">
      <nav id="nav-wrap">
        {/* <img src={logo} alt="logo" className=" h-4 w-4 inline" /> */}
        <a className="mobile-btn" href="#nav-wrap" title="Show navigation">
          Show navigation
        </a>
        <a className="mobile-btn" href="#home" title="Hide navigation">
          Hide navigation
        </a>

        <ul id="nav" className="nav">
          <li className="current">
            <a className="smoothscroll" href="#home">
              Home
            </a>
          </li>
          <li>
            <a className="smoothscroll" href="#portfolio">
              Works
            </a>
          </li>
          <li>
            <a className="smoothscroll" href="#about">
              About
            </a>
          </li>
          <li>
            <a className="smoothscroll" href="#resume">
              Experience
            </a>
          </li>
          <li>
            <a className="smoothscroll" href="#contact">
              Contact
            </a>
          </li>
        </ul>
      </nav>

      <div className="row banner">
        <div className="banner-text">
          <h1 className="responsive-headline">
            {/* <TypeWriter typing={0.5}>{name ? `I'm ${name}.` : null}</TypeWriter> */}
            I'm &nbsp;
            <Typewriter
              words={[
                "Khushi Kothari.",
                "a ReactJS Developer.",
                "a Graphic Designer.",
                "a User Experience Designer.",
                "Khushi Kothari.",
              ]}
              loop={1}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </h1>
          <h3>
            {/* {city}. <span>{occupation}</span>. {description}. */}
            {/* {description} */}
            Elevating <span>User Experiences</span> through empathy and{" "}
            <span>Holistic Design Approach</span>.
          </h3>
          <hr />
          <ul className="social">{networks}</ul>
        </div>
      </div>

      <p className="scrolldown">
        <a className="smoothscroll" href="#portfolio">
          <i className="icon-down-circle animate-bounce"></i>
        </a>
        {/* <div className="h-11 w-44 bg-pink-300 animate-bounce z-100 border-black"></div> */}
      </p>
    </header>
  );
};

export default Header;
