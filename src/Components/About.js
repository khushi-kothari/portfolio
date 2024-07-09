import React from "react";

const About = ({ data }) => {
  if (data) {
    var name = data.name;
    var profilepic = "images/" + data.image;
    var bio = data.bio;
    var street = data.address.street;
    var city = data.address.city;
    var state = data.address.state;
    var zip = data.address.zip;
    var phone = data.phone;
    var email = data.email;
    var resumeDownload = data.resumedownload;
  }

  return (
    <section id="about">
      <div className="row about-container">
        <div className="three columns">
          <img
            className="profile-pic"
            src={profilepic}
            alt="Khushi's Profile Pic"
          />
        </div>
        <div className="nine columns main-col">
          <h2 className="fancy-heading">About Me</h2>
          <p className="leading-5 text-white">
            <h3 className="text-left">
              I have a passion for creating a <span>Positive Change</span> with
              user-friendly interfaces.
            </h3>
            I specialize in manipulating APIs from the frontend, integrating
            user-centered design, psychology, and UX principles to create
            experiences that benefit both users and society.
            <br />
            <br />
            My lifelong interest in psychology and non-fiction has shaped me
            into someone who strives for daily self-improvement. Spirituality
            and meditation have been pivotal in enhancing my critical thinking,
            reducing burnout, and improving relationships. Let's collaborate to
            transform digital experiences into engaging, user-friendly
            platforms!
          </p>
          <br />
          <br />
          <div className="row">
            <div className="columns contact-details">
              <h2 className="fancy-heading">Contact Details</h2>
              <p className="address">
                <span>{name}</span>
                {/* <br />
                <span>
                  {street}
                  <br />
                  {city} {state}, {zip}
                </span>
                <br />
                <span>{phone}</span> */}
                <br />
                <span>{email}</span>
              </p>
            </div>
            <div className="columns download">
              <p className="">
                <a href={resumeDownload} className=" blur-button">
                  <i className="fa fa-download mr-2"></i>Download Resume
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

{
  /* {bio.length > 0 ? (
            bio.map((line, index) =>
              line === " " ? (
                <br key={index} />
              ) : (
                <p key={index} className="text-white">
                  {line}
                </p>
              )
            )
          ) : (
            <p>Loading...</p>
          )} */
}
