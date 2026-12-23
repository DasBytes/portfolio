import React, {useContext} from "react";
import {Fade} from "react-reveal";
import "./EducationCard.scss";
import StyleContext from "../../contexts/StyleContext";

export default function EducationCard({school}) {
  const {isDark} = useContext(StyleContext);

  return (
    <Fade bottom duration={800} distance="20px">
      <div
        className={
          isDark
            ? "education-card education-card-dark"
            : "education-card education-card-light"
        }
      >
        {school.logo && (
          <div className="education-card-left">
            <img
              className="education-roundedimg"
              src={school.logo}
              alt={school.schoolName}
            />
          </div>
        )}
        <div className="education-card-right">
          <div className="education-top-row">
            <h3 className="education-text-school">{school.schoolName}</h3>
            <span className="education-duration-pill">{school.duration}</span>
          </div>
          <h4 className="education-text-subHeader">{school.subHeader}</h4>
          <p className="education-text-desc">{school.desc}</p>
          {school.descBullets && school.descBullets.length > 0 && (
            <div className="education-text-bullets">
              <ul>
                {school.descBullets.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Fade>
  );
}
