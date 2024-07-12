import React, { useEffect, useState } from "react";

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import About from "./Components/About";
import Resume from "./Components/Resume";
import Contact from "./Components/Contact";
import Portfolio from "./Components/Portfolio";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./styles/global.css";
import "tailwindcss/tailwind.css";

const App = () => {
  const [resumeData, setResumeData] = useState({});

  useEffect(() => {
    fetch("/resumeData.json")
      .then((res) => res.json())
      .then((data) => {
        setResumeData(data);
        // setBio(data.bio);
      })
      .catch((error) =>
        console.error("Error fetching data from resumeData.json file:", error)
      );
  }, []);

  return (
    <div className="App">
      <Header data={resumeData.main} />
      <div>
        <Portfolio data={resumeData.portfolio} />
      </div>
      <div>
        <div className="lavender"></div>
        <About data={resumeData.main} />
        {/* <div className="lavender"></div> */}
        <Resume data={resumeData.resume} />
        <ToastContainer />
        <Contact data={resumeData.main} />
        <Footer data={resumeData.main} />
      </div>
    </div>
  );
};

export default App;

{
  // const [bio, setBio] = useState([]);
  /* <About data={resumeData.main} bio={bio} /> */
}
