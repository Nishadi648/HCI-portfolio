export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <img
        className="project-image"
        src={project.screenshot}
        alt={`Screenshot preview of ${project.title}`}
        loading="lazy"
      />
      <div className="project-content">
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label={`Technologies used for ${project.title}`}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <div className="button-row">
          <a className="button" href={project.github} target="_blank" rel="noreferrer">
            GitHub Repository
          </a>
          <a className="button button-secondary" href={project.live} target="_blank" rel="noreferrer">
            Live / Screenshot Link
          </a>
        </div>
      </div>
    </article>
  );
}
