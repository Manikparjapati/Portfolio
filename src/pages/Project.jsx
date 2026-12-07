const projects = [
  {
    title: "Project One",
    description:
      "Replace this placeholder with a project summary, your role, and the outcome.",
  },
  {
    title: "Project Two",
    description:
      "Add another project here with a brief explanation of the challenge and solution.",
  },
  {
    title: "Project Three",
    description:
      "Use this space for a recent build, collaboration, or personal experiment.",
  },
  {
    title: "Project Four",
    description:
      "Add a short case study with the project goal, your contribution, and the result.",
  },
  {
    title: "Project Five",
    description:
      "Showcase a useful tool, interface concept, or collaboration you want visitors to explore.",
  },
  {
    title: "Project Six",
    description:
      "Feature a small experiment and share what you learned while building it.",
  },
];

const Project = () => (
  <section className="page-view" aria-labelledby="page-title">
    <header className="page-heading">
      <p className="page-eyebrow text-size-small">Portfolio</p>
      <h1 id="page-title" className="heading-style-h1">
        Projects
      </h1>
      <p className="page-intro text-size-regular">
        A selection of projects and experiments I have been working on.
      </p>
    </header>

    <div className="page-section-grid">
      {projects.map((project, index) => (
        <article className="page-section-card" key={project.title}>
          <span className="page-section-number text-size-small text-weight-semibold">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h2 className="heading-style-h3">{project.title}</h2>
          <p className="text-size-regular">{project.description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Project;
