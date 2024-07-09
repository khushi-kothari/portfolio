import React from "react";
import "../styles/global.css";

const Portfolio = ({ data }) => {
  if (data) {
    var projects = data.projects.map(function (projects) {
      var projectImage = "images/portfolio/" + projects.image;
      return (
        <div key={projects.title} className="columns portfolio-item">
          <div className="item-wrap">
            <a href={projects.url} title={projects.title} target="_blank">
              <img
                alt={projects.title}
                src={projectImage}
                id="img-height"
                style={{ height: "35vh !important" }}
                width="100%"
              />
              <div id="overlay" className="overlay">
                <div className="portfolio-item-meta work-container">
                  <h2 style={{ color: "white" }}>{projects.title}</h2>
                  <p className="tech-stack">
                    <span>Tech-stack:</span> {projects.category}
                  </p>
                  <p className="work-desc">{projects.desc}</p>
                  <div className="link-icon" style={{ color: "#a1a1a1" }}>
                    <i className="fa fa-link"></i>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      );
    });
  }

  return (
    <section id="portfolio">
      <div className="row">
        <div className="twelve columns collapsed">
          <h1 style={{ marginBottom: "70px" }}>
            Check Out Some of My <span className="fancy-heading">Works</span>.
          </h1>
          <div id="portfolio-wrapper" className="bgrid-halves cf">
            {projects}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
