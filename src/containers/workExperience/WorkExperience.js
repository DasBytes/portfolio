import React, {useContext} from "react";
import "./WorkExperience.scss";
import ExperienceCard from "../../components/experienceCard/ExperienceCard";
import {workExperiences} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function WorkExperience() {
  const {isDark} = useContext(StyleContext);
  if (workExperiences.display) {
    return (
      <section className="main" id="experience">
        <Fade bottom duration={800} distance="20px">
          <div className="experience-container" id="workExperience">
            <h1 className="experience-heading">Experience</h1>
            <p
              className={
                isDark
                  ? "dark-mode experience-subtitle"
                  : "subTitle experience-subtitle"
              }
            >
              PROFESSIONAL INTERNSHIP & INDUSTRY HANDS-ON WORK
            </p>
            <div className="experience-cards-div">
              {workExperiences.experience.map((card, i) => {
                return (
                  <ExperienceCard
                    key={i}
                    isDark={isDark}
                    cardInfo={{
                      company: card.company,
                      location: card.location,
                      desc: card.desc,
                      date: card.date,
                      companylogo: card.companylogo,
                      role: card.role,
                      descBullets: card.descBullets
                    }}
                  />
                );
              })}
            </div>
          </div>
        </Fade>
      </section>
    );
  }
  return null;
}
