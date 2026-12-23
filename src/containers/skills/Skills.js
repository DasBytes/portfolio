import React, {useContext} from "react";
import "./Skills.scss";
import SoftwareSkill from "../../components/softwareSkills/SoftwareSkill";
import {skillsSection} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function Skills() {
  const {isDark} = useContext(StyleContext);
  if (!skillsSection.display) {
    return null;
  }

  return (
    <section className={isDark ? "dark-mode main" : "main"} id="skills">
      <Fade bottom duration={800} distance="25px">
        <div className="skills-header-block">
          <h1 className={isDark ? "dark-mode skills-heading" : "skills-heading"}>
            {skillsSection.title}
          </h1>
          <p
            className={
              isDark
                ? "dark-mode subTitle skills-text-subtitle"
                : "subTitle skills-text-subtitle"
            }
          >
            {skillsSection.subTitle}
          </p>
        </div>

        <SoftwareSkill />

        {skillsSection.skillCategories && (
          <div className="skill-categories-grid">
            {skillsSection.skillCategories.map((group, idx) => (
              <div
                key={idx}
                className={
                  isDark ? "skill-bento-card dark-card" : "skill-bento-card"
                }
              >
                <div className="skill-bento-title">
                  <span className="skill-bento-icon">
                    <i className={group.icon} />
                  </span>
                  <h3>{group.category}</h3>
                </div>
                <div className="skill-pills-wrap">
                  {group.items.map((item, i) => (
                    <span key={i} className="skill-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="skills-highlights-list">
          {skillsSection.skills.map((skill, i) => (
            <p
              key={i}
              className={
                isDark ? "dark-mode subTitle skills-text" : "subTitle skills-text"
              }
            >
              {skill}
            </p>
          ))}
        </div>
      </Fade>
    </section>
  );
}
