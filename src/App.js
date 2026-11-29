import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import CV from './Theodora_Frantzi_CV.pdf';
import WorkExperience from './Theodora_Frantzi_Work_Experience.pdf';
// import ME from './ME.jpg';
import ME from './profile.png'
import { Carousel } from 'react-bootstrap';
import Navigation from './components/Navigation';
import Illustration from './components/Illustration';
import imPr1 from './imPr1.jpg';
import imPr2 from './imPr2.jpg';
import imPr2m from './imPrm2.jpg';
import imPr3 from './imgPr3.jpg';
import imPr4 from './imPr4.jpg';
import imPr5 from './imPr5.jpg';
import imPr6 from './imPr6.jpg';

const workLinks = {
  web: "https://www.linkedin.com/in/theodora-frantzi",

  design: "https://github.com/FRANTZITHEODORA/HTML-CSS-TEMPLATE",

  frontend: "https://github.com/FRANTZITHEODORA/GitHub-Dashboard",

  backend: "https://github.com/FRANTZITHEODORA/Simple-Video-Game-Management-System-API",

  android: "https://github.com/FRANTZITHEODORA/movieflix-app"
};

const work = [
  ['Web & CMS', 'Sitefinity / WordPress / SEO', 'web'],
  ['UX/UI Design', 'Interface Design / Figma', 'design'],
  ['Frontend Development', 'React / JavaScript', 'code'],
  ['Backend Development', 'Node.js / PHP / REST APIs', 'database'],
  ['Android Development', 'Kotlin / Java', 'android']
];
const skillIcon = (category) => {
  const c = category.toLowerCase();
  return /android|mobile/.test(c) ? 'android' : /data|firebase|back/.test(c) ? 'database' : /design|ui|ux/.test(c) ? 'design' : /front|program/.test(c) ? 'code' : 'web';
};
function Heading({children}) { return <h2 className="section-heading">{children}</h2>; }
function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // const API_URL = process.env.NODE_ENV === 'production'
  //   ? 'https://backend-repo-production-cb1a.up.railway.app/api/data'
  //   : 'http://localhost:8080/api/data';
  const API_URL = 'https://backend-repo-production-cb1a.up.railway.app/api/data';

  useEffect(() => {
    axios.get(API_URL)
      .then(response => {
        setData(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message || 'An error occurred while fetching data');
        setLoading(false);
      });
  }, [API_URL]);

const handleDownload = () => {
  const link = document.createElement('a');
  link.href = CV;
  link.download = 'Theodora_Frantzi_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  if (loading) return <div className="portfolio status">Loading...</div>;
  if (error) return <div className="portfolio status">Error: {error}</div>;
  return (
    <div className="portfolio">
      <header className="hero" id="home">
        <Navigation name={data?.name} onDownload={handleDownload} />
        <div className="hero-inner wrap">
          <div className="hero-copy">
            <h1>{data?.name}</h1>
            <p className="job-title">{data?.jobTitle}</p>
            <a className="portfolio-button" href="#work">View my work <span>→</span></a>
          </div>
          <img className="portrait" src={ME} alt={data?.name} />
        </div>
      </header>
      <main className="wrap">
        <section id="work">
  <Heading>Selected work</Heading>

  <div className="work-grid">
    {work.map(([title, subtitle, kind]) => {

      const linkKey =
        kind === 'code' ? 'frontend' :
        kind === 'database' ? 'backend' :
        kind;

      const link = workLinks[linkKey];

      const Card = link ? 'a' : 'article';

      return (
        <Card
          className="work-card tile"
          key={kind}
          {...(link ? {
            href: link,
            target: "_blank",
            rel: "noopener noreferrer"
          } : {})}
        >
          <Illustration kind={kind} />

          <div className="tile-copy">
            <div>
              <h3>{title}</h3>
              <p>{subtitle}</p>
            </div>

            {link && (
              <span aria-hidden="true">→</span>
            )}
          </div>
        </Card>
      );
    })}
  </div>
</section>
<section id="profile">

  <Heading>About Me</Heading>

  <div className="about-layout">

    <div className="about-intro">

      <span className="about-eyebrow">
        A LITTLE ABOUT ME
      </span>

      <h3>Curiosity meets technology.</h3>

      <p>
        I am a Website Administrator and Software
        Developer with a background in web and
        native Android development.
      </p>

      <p>
        My interests extend across frontend and backend
        development, REST APIs, data management,
        AI integrations and workflow automation.
        I enjoy building practical digital solutions
        and understanding how technology works
        behind the scenes.
      </p>

      <p>
        I am currently expanding my knowledge in
        Data Science and Artificial Intelligence,
        combining professional experience with
        academic studies and personal projects.
      </p>

    </div>

    <div className="career-panel">

      <h3>Professional Journey</h3>

      <div className="career-item">

        <span className="career-date">
          MAY 2025 — PRESENT
        </span>

        <h4>ALUMIL</h4>

        <p className="career-role">
          Website Administrator
        </p>

        <p className="career-technologies">
          Sitefinity · WordPress · SEO · Accessibility
          · API Integrations
        </p>

      </div>

      <div className="career-item">

        <span className="career-date">
          DEC 2022 — NOV 2023
        </span>

        <h4>3PI Information Systems</h4>

        <p className="career-role">
          Android Developer
        </p>

        <p className="career-technologies">
          Kotlin · Java · Android SDK · REST APIs
        </p>

      </div>

    </div>

  </div>

  <div className="experience-grid">

    {[
      ['04', 'Web Development'],
      ['04', 'Android Development'],
      ['02', 'WordPress / WooCommerce']
    ].map(([years, title]) => (

      <div className="experience" key={title}>

        <div className="experience-number">
          {years} <span>YEARS</span>
        </div>

        <strong>{title}</strong>

      </div>

    ))}

  </div>

  <div className="additional-experience">

    <div className="additional-experience-copy">

      <h3>Beyond Technology</h3>

      <p>
        Additional professional experience
        outside the technology sector.
      </p>

    </div>

    <a
      className="portfolio-button"
      href={WorkExperience}
      download="Theodora_Frantzi_Work_Experience.pdf"
    >
      ↓ Download Work Experience
    </a>

  </div>

</section>
        <section id="skills">
          <Heading>Skills</Heading>
          <div className="skills-grid">
            {Object.keys(data.skills).map((category, index) => (
              <article className="tile skill-tile" key={index}>
                <Illustration kind={skillIcon(category)} />
                <div className="tile-copy"><div><h3>{category}</h3><ul>{data.skills[category].map((skill, i) => <li key={i}>{skill}</li>)}</ul></div></div>
              </article>
            ))}
          </div>
        </section>
       <section id="studies">

  <Heading>Studies</Heading>

  <div className="studies-grid">

    <article className="study tile">
      <Illustration kind="study" />
      <div>
        <h3>Hellenic Open University</h3>
        <p>Computer Science</p>
        <span className="study-year">
          Second Year · In Progress
        </span>
      </div>
    </article>

    <article className="study tile">
      <Illustration kind="study" />
      <div>
        <h3>Metropolitan College</h3>
        <p>Data Science & Artificial Intelligence</p>
        <span className="study-year">
          First Year · In Progress
        </span>
      </div>
    </article>

    {data.studies.map((study, index) => (
      <article className="study tile" key={index}>
        <Illustration kind="study" />
        <div>
          <h3>{study.institution}</h3>
          <p>{study.degree}</p>
        </div>
      </article>
    ))}

  </div>

</section>
        <section id="carousel">
          <Heading>Featured Project</Heading>
          <div className="project-detail">
            <Carousel className="project-carousel">
              {[imPr1, imPr2, imPr2m, imPr3, imPr4, imPr5, imPr6].map((src, i) => <Carousel.Item key={i}><img src={src} alt={`Image ${i+1}`} className="carousel-image"/><Carousel.Caption><p>This is the caption for Image {i+1}.</p></Carousel.Caption></Carousel.Item>)}
            </Carousel>
            <div className="project-description"><h3>Rental Property Application</h3>

<p>
    A native Android application designed for browsing
    and publishing rental property listings, developed
    using Kotlin and Android Studio.
</p>

<p>
    The application uses Firebase to manage data and
    allows registered users to create and publish
    their own property listings.
</p>

<p>
    This project demonstrates my experience in mobile
    application development, data integration and
    building functional user interfaces.
</p>

<div className="project-technologies">
    <span>Kotlin</span>
    <span>Android Studio</span>
    <span>Firebase</span>
    <span>Android SDK</span>
</div><p>          Next to this, you can see a sample of my work. It is an application I developed using <span className="highlight">Android Studio</span> and <span className="highlight">Kotlin</span>. 
          To fetch the data, I used <span className="highlight">Firebase Console</span>. As you can see from the screenshots, it is a fully functional application 
          that hosts rental property listings, allowing registered users to upload their own listings. Of course, before moving 
          to production, the app would need to be enriched with more functionality and an even more refined <span className="highlight">UI</span>.</p><a className="portfolio-button" href={data.codeLink} target="_blank" rel="noopener noreferrer">View source code ↗</a></div>
          </div>
        </section>
      </main>
      <footer id="contactDetails" className="contact-footer">
        <div className="wrap">
          <div className="footer-top"><h2>Let’s connect</h2><a className="portfolio-button" href={`mailto:${data.email}`}>Get in touch →</a></div>
          <div className="footer-details"><div><h3>{data.name}</h3><p>Email: {data.email}</p><p>Phone: {data.phone}</p><p>Location: {data.location}</p></div><div className="social-links"><a href={data.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={data.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></div>
        </div>
      </footer>
    </div>
  );
}
export default App;
