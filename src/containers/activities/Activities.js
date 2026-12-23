import React, {useContext} from "react";
import "./Activities.scss";
import {activitiesSection} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function Activities() {
  const {isDark} = useContext(StyleContext);

  if (!activitiesSection.display) {
    return null;
  }

  return (
    <section className="main" id="activities">
      <Fade bottom duration={800} distance="20px">
        <h1 className="activities-heading">{activitiesSection.title}</h1>
        <p
          className={
            isDark
              ? "dark-mode activities-subtitle"
              : "subTitle activities-subtitle"
          }
        >
          {activitiesSection.subtitle}
        </p>

        <div className="activities-grid">
          <div className="activities-list-col">
            {activitiesSection.activities.map((item, idx) => (
              <div
                key={idx}
                className={
                  isDark ? "activity-card dark-card" : "activity-card"
                }
              >
                <div className="activity-icon-box">
                  <i className={item.icon} />
                </div>
                <div className="activity-info">
                  <span className="activity-period">{item.period}</span>
                  <h3>{item.title}</h3>
                  <p>{item.organization}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            className={
              isDark ? "languages-panel dark-card" : "languages-panel"
            }
          >
            <div className="languages-header">
              <span className="activity-icon-box">
                <i className="fas fa-language" />
              </span>
              <h3>Languages</h3>
            </div>
            <p className="languages-desc">
              Bilingual communication for technical collaboration and reporting.
            </p>
            <div className="languages-list">
              {activitiesSection.languages.map((lang, idx) => (
                <div key={idx} className="language-item">
                  <span className="language-name">{lang.name}</span>
                  <span className="language-level">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Fade>
    </section>
  );
}
