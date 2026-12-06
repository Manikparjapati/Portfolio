import "./pages.css";

const pageContent = {
  home: {
    title: "Home",
    intro: "A quick overview of who I am and what I do.",
    sections: [
      {
        title: "Welcome",
        description: "I create thoughtful digital experiences, from the first idea to the final details.",
      },
      {
        title: "What I Do",
        description: "I enjoy turning complex ideas into clear, accessible, and useful products.",
      },
      {
        title: "Currently",
        description: "Exploring new ways to build polished interfaces and better web experiences.",
      },
    ],
  },
  about: {
    title: "About",
    intro: "A little more about my background, interests, and approach.",
    sections: [
      {
        title: "My Background",
        description: "Add a short introduction to your experience, studies, and what brought you here.",
      },
      {
        title: "Skills & Tools",
        description: "List the technologies, tools, and strengths you use to bring ideas to life.",
      },
      {
        title: "How I Work",
        description: "Share how you approach collaboration, problem-solving, and the details that matter.",
      },
    ],
  },
  project: {
    title: "Projects",
    intro: "A selection of projects and experiments I have been working on.",
    sections: [
      {
        title: "Project One",
        description: "Replace this placeholder with a project summary, your role, and the outcome.",
      },
      {
        title: "Project Two",
        description: "Add another project here with a brief explanation of the challenge and solution.",
      },
      {
        title: "Project Three",
        description: "Use this space for a recent build, collaboration, or personal experiment.",
      },
    ],
  },
};

const Pages = ({ page }) => {
  const content = pageContent[page] || pageContent.home;

  return (
    <section className="page-view" aria-labelledby="page-title">
      <header className="page-heading">
        <p className="page-eyebrow text-size-small">Portfolio</p>
        <h1 id="page-title" className="heading-style-h1">{content.title}</h1>
        <p className="page-intro text-size-regular">{content.intro}</p>
      </header>

      <div className="page-section-grid">
        {content.sections.map((section, index) => (
          <article className="page-section-card" key={section.title}>
            <span className="page-section-number text-size-small">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className="heading-style-h3">{section.title}</h2>
            <p className="text-size-regular">{section.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Pages;
