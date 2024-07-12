import React, { useRef, useState } from "react";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = ({ data }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");

  if (data) {
    var contactName = data.name;
    var contactEmail = data.email;
    var contactMessage = data.contactmessage;
  }

  const formRef = useRef();

  const notifySuccess = (message) => toast.success(message);
  const notifyError = (message) => toast.error(message);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const submitForm = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    if (!name || !message) {
      alert("Please fill in all the required fields marked with a *");
      notifyError("Please fill in all the required fields marked with a *");
      return;
    }

    const templateParams = {
      from_name: formRef.current.from_name.value,
      from_email: formRef.current.from_email.value,
      subject: formRef.current.subject.value,
      message: formRef.current.message.value,
    };

    console.log(templateParams);

    try {
      const response = await emailjs.send(
        "service_fkryaq3",
        "template_fsizu2g",
        templateParams,
        {
          publicKey: "e8-cWZKBwg5W9k-Ib",
        }
      );
      console.log("SUCCESS!", response.status, response.text);
      alert("Message sent successfully!");
      notifySuccess("Message sent successfully!");

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setEmailError("");
    } catch (err) {
      if (err instanceof emailjs.EmailJSResponseStatus) {
        console.log("EMAILJS FAILED...", err);
      } else {
        console.log("ERROR", err);
      }
      alert("Failed to send the message. Please try again.");
      notifyError("Failed to send the message. Please try again.");
    }
  };

  return (
    <section id="contact">
      <div className="row section-head">
        {/* <div className="two columns header-col">
          <h1>
            <span>Get In Touch.</span>
          </h1>
        </div> */}

        <div className="ten columns">
          <p className="lead">{contactMessage}</p>
        </div>
      </div>

      <div className="row">
        <div className="eight columns">
          <form ref={formRef} onSubmit={submitForm}>
            <fieldset>
              <div>
                <label htmlFor="contactName" className="">
                  Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  defaultValue=""
                  value={name}
                  size="35"
                  id="contactName"
                  name="from_name"
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                {emailError && <p className="error-text">{emailError}</p>}
                <label htmlFor="contactEmail" className="">
                  Email
                  {/* <span className="required">*</span> */}
                </label>
                <input
                  type="email"
                  defaultValue=""
                  value={email}
                  size="35"
                  id="contactEmail"
                  name="from_email"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="contactSubject" className="">
                  Subject
                </label>
                <input
                  type="text"
                  defaultValue=""
                  value={subject}
                  size="35"
                  id="contactSubject"
                  name="subject"
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="contactMessage" className="">
                  Message <span className="required">*</span>
                </label>
                <textarea
                  cols="50"
                  rows="15"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  id="contactMessage"
                  name="message"
                  required
                ></textarea>
              </div>

              <div>
                <button onClick={submitForm} type="submit" className="submit">
                  Send Message
                </button>
              </div>
            </fieldset>
          </form>
          {/* <ToastContainer /> */}
        </div>

        <aside className="four columns footer-widgets">
          <div className="widget widget_contact">
            <h4>
              <span className="fancy-heading text-white">Contact me</span>
            </h4>
            <p className="address">
              {contactName}
              <br />
              {contactEmail}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Contact;

// let street = data.address.street;
// let city = data.address.city;
// let state = data.address.state;
// let zip = data.address.zip;
// let phone = data.phone;
