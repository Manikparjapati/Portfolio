const sections = [
  {
    title: "My Background",
    description:
      "Add a short introduction to your experience, studies, and what brought you here.",
  },
  {
    title: "How I Work",
    description:
      "Share how you approach collaboration, problem-solving, and the details that matter.",
  },
  {
    title: "Experience",
    description:
      "Add roles, learning experiences, or milestones that have shaped your work.",
  },
  {
    title: "What I Value",
    description:
      "Describe the principles you bring to a project, from clear communication to thoughtful iteration.",
  },
  {
    title: "Beyond Work",
    description:
      "Share a few interests or activities that help visitors get to know you better.",
  },
];

const About = () => (
  <section className="page-view" aria-labelledby="page-title">
    <header className="page-heading">
      <p className="page-eyebrow text-size-small">Portfolio</p>
      <h1 id="page-title" className="heading-style-h1">
        About
      </h1>
      <p className="page-intro text-size-regular">
        A little more about my background, interests, and approach.
      </p>
    </header>

    <div className="page-section-grid">
      {sections.map((section, index) => (
        <article className="page-section-card glass-card" key={section.title}>
          <span className="page-section-number text-size-small text-weight-semibold">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h2 className="heading-style-h3">{section.title}</h2>
          <p className="text-size-regular">{section.description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default About;
