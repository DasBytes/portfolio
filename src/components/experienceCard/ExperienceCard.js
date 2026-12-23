import React from "react";
import "./ExperienceCard.scss";

export default function ExperienceCard({cardInfo, isDark}) {
  return (
    <div
      className={
        isDark
          ? "experience-card experience-card-dark"
          : "experience-card experience-card-light"
      }
    >
      <div className="experience-card-top">
        <div className="experience-logo-wrap">
          {cardInfo.companylogo ? (
            <img
              className="experience-logo"
              src={cardInfo.companylogo}
              alt={cardInfo.company}
            />
          ) : (
            <i className="fas fa-briefcase" />
          )}
        </div>
        <div className="experience-meta">
          <span className="experience-date-pill">{cardInfo.date}</span>
          <h3 className="experience-role">{cardInfo.role}</h3>
          <p className="experience-company">
            {cardInfo.company}
            {cardInfo.location ? ` • ${cardInfo.location}` : ""}
          </p>
        </div>
      </div>

      <p className="experience-desc">{cardInfo.desc}</p>

      {cardInfo.descBullets && cardInfo.descBullets.length > 0 && (
        <ul className="experience-bullets">
          {cardInfo.descBullets.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
