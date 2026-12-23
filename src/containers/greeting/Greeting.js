import React, {useContext} from "react";
import {Fade} from "react-reveal";
import emoji from "react-easy-emoji";
import "./Greeting.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import {greeting} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  const {isDark} = useContext(StyleContext);
  if (!greeting.displayGreeting) {
    return null;
  }

  return (
    <Fade bottom duration={800} distance="30px">
      <section className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div className="hero-status-pill">
              <span className="status-dot" />
              <span>{greeting.availability}</span>
            </div>

            <h1
              className={isDark ? "dark-mode greeting-text" : "greeting-text"}
            >
              {greeting.title}{" "}
              <span className="wave-emoji">{emoji("👋")}</span>
            </h1>

            <p className="hero-role-tag">
              <span>{greeting.roleTag}</span>
              <span className="hero-location">
                <i className="fas fa-map-marker-alt" /> {greeting.location}
              </span>
            </p>

            <p
              className={
                isDark
                  ? "dark-mode greeting-text-p"
                  : "greeting-text-p subTitle"
              }
            >
              {greeting.subTitle}
            </p>

            <div id="resume" className="empty-div"></div>
            <SocialMedia />

            <div className="button-greeting-div">
              <Button text="Contact Me" href="#contact" />
              {greeting.resumeLink && (
                <a
                  href={greeting.resumeLink}
                  download="Pranta_Das_CV.pdf"
                  className="download-link-button"
                >
                  <Button text="Download CV" />
                </a>
              )}
              <a href="#projects" className="secondary-hero-link">
                Explore Projects <i className="fas fa-arrow-right" />
              </a>
            </div>
          </div>

          <div className="greeting-image-div">
            <div
              className={
                isDark ? "hero-bento-card dark-card" : "hero-bento-card"
              }
            >
              <div className="bento-header">
                <div className="bento-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <span className="bento-filename">pranta.profile.json</span>
              </div>

              <div className="bento-code-block">
                <div>
                  <span className="code-key">"education"</span>:{" "}
                  <span className="code-str">"B.Sc. CSE @ East Delta Univ."</span>,
                </div>
                <div>
                  <span className="code-key">"focus"</span>:{" "}
                  <span className="code-str">
                    ["Full-Stack Web", "Flutter", "Data & Excel"]
                  </span>
                  ,
                </div>
                <div>
                  <span className="code-key">"status"</span>:{" "}
                  <span className="code-emerald">"Available for Hire"</span>
                </div>
              </div>

              <div className="bento-stats-grid">
                {greeting.highlights &&
                  greeting.highlights.map((item, idx) => (
                    <div key={idx} className="bento-stat-item">
                      <span className="stat-label">{item.label}</span>
                      <span className="stat-value">{item.value}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Fade>
  );
}
