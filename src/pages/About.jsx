import { profile } from '../data/profile.js';

export default function About() {
  return (
    <section className="content-grid" aria-labelledby="about-title">
      <div className="section-intro">
        <p className="eyebrow">About Me</p>
        <h1 id="about-title">Education, skills, and career direction</h1>
        
      </div>

      <article className="info-card">
        <h2>Educational Background</h2>
        <ul>
          {profile.education.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>

      <article className="info-card">
        <h2>Technical Skills</h2>
        <ul className="tag-list">
          {profile.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </article>

      <article className="info-card full-width-card">
        <h2>Career Aspirations</h2>
        <p>{profile.aspirations}</p>
      </article>
    </section>
  );
}
