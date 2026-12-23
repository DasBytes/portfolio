import React, {useContext, useState} from "react";
import Headroom from "react-headroom";
import "./Header.scss";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";
import {
  greeting,
  workExperiences,
  skillsSection,
  educationInfo,
  bigProjects,
  achievementSection,
  activitiesSection
} from "../../portfolio";

function Header() {
  const {isDark} = useContext(StyleContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const viewExperience = workExperiences.display;
  const viewSkills = skillsSection.display;
  const viewEducation = educationInfo.display;
  const viewProjects = bigProjects.display;
  const viewAchievement = achievementSection.display;
  const viewActivities = activitiesSection.display;

  const closeMenu = () => setMenuOpen(false);

  return (
    <Headroom>
      <header className={isDark ? "dark-menu header" : "header"}>
        <a href="#greeting" className="logo" onClick={closeMenu}>
          <span className="logo-monogram">PD</span>
          <span className="logo-name">{greeting.username}</span>
        </a>
        <input
          className="menu-btn"
          type="checkbox"
          id="menu-btn"
          checked={menuOpen}
          onChange={() => setMenuOpen(prev => !prev)}
        />
        <label
          className="menu-icon"
          htmlFor="menu-btn"
          aria-label="Toggle navigation"
        >
          <span className={isDark ? "navicon navicon-dark" : "navicon"}></span>
        </label>
        <ul className={isDark ? "dark-menu menu" : "menu"}>
          {viewSkills && (
            <li>
              <a href="#skills" onClick={closeMenu}>
                Skills
              </a>
            </li>
          )}
          {viewExperience && (
            <li>
              <a href="#experience" onClick={closeMenu}>
                Experience
              </a>
            </li>
          )}
          {viewEducation && (
            <li>
              <a href="#education" onClick={closeMenu}>
                Education
              </a>
            </li>
          )}
          {viewProjects && (
            <li>
              <a href="#projects" onClick={closeMenu}>
                Projects
              </a>
            </li>
          )}
          {viewAchievement && (
            <li>
              <a href="#achievements" onClick={closeMenu}>
                Achievements
              </a>
            </li>
          )}
          {viewActivities && (
            <li>
              <a href="#activities" onClick={closeMenu}>
                Activities
              </a>
            </li>
          )}
          <li>
            <a href="#contact" className="nav-cta" onClick={closeMenu}>
              Contact
            </a>
          </li>
          <li className="theme-toggle-item">
            <ToggleSwitch />
          </li>
        </ul>
      </header>
    </Headroom>
  );
}
export default Header;
