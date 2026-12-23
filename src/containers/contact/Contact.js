import React, {useContext} from "react";
import "./Contact.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {contactInfo} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function Contact() {
  const {isDark} = useContext(StyleContext);
  return (
    <Fade bottom duration={800} distance="20px">
      <section className="main contact-margin-top" id="contact">
        <div
          className={
            isDark ? "contact-glass-card dark-card" : "contact-glass-card"
          }
        >
          <div className="contact-header">
            <h1 className="heading contact-title">{contactInfo.title}</h1>
            <p
              className={
                isDark
                  ? "dark-mode contact-subtitle"
                  : "subTitle contact-subtitle"
              }
            >
              {contactInfo.subtitle}
            </p>
            <div className="contact-info-grid">
              {contactInfo.location && (
                <div className="contact-info-pill">
                  <i className="fas fa-map-marker-alt" />
                  <span>{contactInfo.location}</span>
                </div>
              )}
              {contactInfo.number && (
                <a
                  className="contact-info-pill"
                  href={"tel:" + contactInfo.number.replace(/\s+/g, "")}
                >
                  <i className="fas fa-phone-alt" />
                  <span>{contactInfo.number}</span>
                </a>
              )}
              <a
                className="contact-info-pill"
                href={"mailto:" + contactInfo.email_address}
              >
                <i className="fas fa-envelope" />
                <span>{contactInfo.email_address}</span>
              </a>
            </div>
            <div className="contact-social-wrap">
              <SocialMedia />
            </div>
          </div>
        </div>
      </section>
    </Fade>
  );
}
