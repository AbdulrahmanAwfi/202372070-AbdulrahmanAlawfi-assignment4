import { useState } from "react";
export function Navigation() {
  function goTo(id) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <nav id="navigation" aria-label="Portfolio">
      <button id="aboutBtn" onClick={() => goTo("about")}>About Me</button>
      <button id="projectsBtn" onClick={() => goTo("projects")}>Projects</button>
      <button id="contactBtn" onClick={() => goTo("contact")}>Contact</button>
    </nav>
  );
}

export function About() {
  return (
    <section id="about">
      <div>
        <h1>About Me</h1>
      </div>
      <div id="s1">
        <div>
          <p />
          <div>A paassionate junior student at KFUPM majoring in computer science.{" "}</div>
          <div>Intersted in programming and engineering of AI applications and data science.{" "}</div>
          <div>An experienced volunteer, helped in hajj guidence for 3 consecutive years and been in the scouts club also.{" "}</div>
          <p />
        </div>
        <div>
          <img src="assets/images/me.jpg" alt="My Image" />
        </div>
      </div>
    </section>
  );
}

const projects = [
  {
    title: "Star Game",
    description:
      "A JavaFX color-matching game that tests reaction time and mouse accuracy.",
  },
  {
    title: "16-bit Pipelined Processor",
    description:
      "A five-stage processor built from logic gates to perform arithmetic operations.",
  },
  {
    title: "Building reports website",
    description:
      "A responsive React site with a sophisticated front and back end and database integrated, authentication, and authorization.",
  },
  {
    title: "Deep learning model",
    description:
      "A python deep learning model using sklearn to predict the class of a given plant based on data given, using a public kaggle dataset.",
  },
];

const skillGroups = [
  {
    title: "Hard Skills",
    skills: ["JavaScript", "React", "HTML", "CSS", "Java", "JavaFX", "Python"],
  },
  {
    title: "Soft Skills",
    skills: ["Teamwork", "Communication", "Problem-solving", "Adaptability"],
  },
];
const certificates = [
  {
    title: "Agentic AI and Autonomous systems",
    issuer: "KFUPM Innovation Hub",
    image: "assets/images/certificates/agentic_ai.jpg",
    url: "",
  },
];

export function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="card-grid">
        {projects.map(({ title, description }) => (
          <article className="card" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>

      <div className="card-grid">
        {skillGroups.map((group) => (
          <div className="card skill-group" key={group.title}>
            <h3>{group.title}</h3>

            <ul className="skill-list" aria-label={group.title}>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function CertificateCard({ certificate }) {
  const [showImage, setShowImage] = useState(false);
  const { title, issuer, image, url } = certificate;

  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{issuer}</p>

      <div className="certificate-actions">
        {image && (
          <button
            type="button"
            aria-expanded={showImage}
            onClick={() => setShowImage((visible) => !visible)}
          >
            {showImage ? "Hide certificate" : "Show certificate"}
          </button>
        )}

        {url && (
          <a className="credential" href={url} target="_blank" rel="noreferrer">
            View credential
          </a>
        )}
      </div>

      {showImage && image && (
        <img
          className="certificate-image"
          src={image}
          alt={`${title} certificate issued by ${issuer}`}
        />
      )}
    </article>
  );
}

export function Certificates() {
  return (
    <section id="certificates">
      <h2>Certificates</h2>

      {certificates.length === 0 ? (
        <p>No certificates listed yet.</p>
      ) : (
        <div className="card-grid">
          {certificates.map((certificate) => (
            <CertificateCard
              key={`${certificate.issuer}-${certificate.title}`}
              certificate={certificate}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact">
      <div>
        <h1>Contact Me</h1>
        <div>
          <div id="email">
            <p>email: s202372070@kfupm.edu.sa</p>
          </div>
          <div id="phone">
            <p>phone number: +966 59 300 9292</p>
          </div>
          <div id="github">
            <a href="https://github.com/AbdulrahmanAwfi" target="_blank">GitHub</a>
          </div>
          <div id="linkedin">
            <a href="https://www.linkedin.com/in/abdulrahman-alawfi-b70601280" target="_blank">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}
