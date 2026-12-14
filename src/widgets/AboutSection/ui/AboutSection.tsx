import React from 'react';
import { useScrollAnimation } from '@/shared/hooks/useScrollAnimation';
import { userData } from '@/entities/user/config/userData';

const list_achie = [
  { name: "awards", value: "19" },
  { name: "xp years", value: "1.5" },
  { name: "papers", value: "2" },
  { name: "gpa", value: userData.gpa.replace('/10', '') }
];

const title_about = {
  title: `${userData.job} · ${userData.tagline}`,
  content: userData.about.slice(1).join(' ')
};

export const AboutSection: React.FC = () => {
  const { ref, isLoaded } = useScrollAnimation(450);

  return (
    <section className="section" id="about" ref={ref} >
      <div className="elementor-spacer-inner-background">
        <div className="elementor-spacer-inner space1"></div>
      </div>
      <h1 className="title-section">about</h1>

      <div className={`about-info text-main ${isLoaded ? "load" : ""}`}>
        <h3 className="info-title">name</h3>
        <ul className="info-content"><li>{userData.name}</li></ul>
        <h3 className="info-title">birthday</h3>
        <ul className="info-content"><li>27. 11. 2004.</li></ul>
        <h3 className="info-title">email</h3>
        <ul className="info-content"><li>{userData.email}</li></ul>
        <h3 className="info-title">phone</h3>
        <ul className="info-content none-decoration"><li>(+84)915014470</li></ul>
        <h3 className="info-title">location</h3>
        <ul className="info-content"><li>{userData.location}</li></ul>
        <h3 className="info-title">interests</h3>
        <ul className="info-content"><li>Games, Code, Music</li></ul>
        <h3 className="info-title">educate</h3>
        <ul className="info-content">
          <li>{userData.education}, </li>
          <li>GPA: <span id="gpa">{userData.gpa}</span></li>
        </ul>
      </div>

      <div className="about-achie text-main">
        <div className={`about-achie-head ${isLoaded ? "load" : ""}`}>
          {list_achie.map((achie, index) => (
            <div key={index} className="about-achie-box">
              <h3 className="about-achie-box-title">{achie.name}</h3>
              <h1 className="about-achie-box-content light">{achie.value}</h1>
            </div>
          ))}
        </div>
        <div className="about-achie-body">
          <div className={`about-chie-des-title ${isLoaded ? "load" : ""}`}>
            <h1 id="about-des-title">{title_about.title}</h1>
          </div>
          <div className={`about-chie-des-content ${isLoaded ? "load" : ""}`}>
            <p id="about-des-content">{title_about.content}</p>
          </div>
          <div className={`box-download ${isLoaded ? "load" : ""}`}>
            <a className="background-main" href={userData.cvLink} id="button-downloadcv" target="_blank" rel="noreferrer">
              Download My CV
              <i className="fa-solid fa-download"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
