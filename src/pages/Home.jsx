import SkillsSection from "./SkillsSection";

const Home = ({ onNavigate }) => {
  const handleWorkNavigation = (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    onNavigate("projects");
  };

  return (
    <>
      <section className="page-view home-hero" aria-labelledby="page-title">
        <div className="home-hero-content">
          <p className="home-hero-eyebrow text-size-small text-weight-bold">
            Hi, I'm Manik Prajapati
          </p>
          <h1 id="page-title" className="home-hero-title heading-style-h1">
            Creative <span>Frontend Developer</span> &amp; Web Designer
          </h1>
          <p className="home-hero-description text-size-medium">
            I build modern, responsive, and interactive websites that combine
            clean code with creative design. I specialize in frontend
            development, smooth animations, and engaging user experiences.
          </p>
          <p className="home-hero-tagline text-size-large font-family-heading">
            Turning creative ideas into meaningful digital experiences.
          </p>
          <p className="home-hero-status text-size-small">
            Currently pursuing MCA <span aria-hidden="true">|</span>{" "}
            <strong className="text-weight-bold">
              Available for Freelance Projects
            </strong>
          </p>
          <div className="home-hero-actions">
            <a
              className="hero-button hero-button-primary text-size-small text-weight-bold"
              href="/projects"
              onClick={handleWorkNavigation}
            >
              Explore My Work
            </a>
            <a
              className="hero-button hero-button-secondary text-size-small text-weight-bold"
              href="mailto:?subject=Freelance%20Project%20Inquiry"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>

        <div className="home-hero-graphic" aria-hidden="true">
          <img
            src={`${import.meta.env.BASE_URL}Hero%20graphic.png`}
            alt=""
            decoding="async"
          />
        </div>
      </section>

      <section className="page-view home-about" aria-labelledby="about-title">
        <header className="home-about-heading">
          <div>
            <p className="page-eyebrow text-size-small text-weight-semibold">
              Get to know me
            </p>
            <h2 id="about-title" className="heading-style-h2">
              About Me
            </h2>
          </div>
          <span className="home-about-index text-size-small">PROFILE / 01</span>
        </header>

        <div className="home-about-grid">
          <div className="home-about-art" aria-hidden="true">
            <div className="about-art-window">
              <div className="about-art-toolbar">
                <span className="about-art-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span>creative / studio</span>
                <span className="about-art-arrow">↗</span>
              </div>
              <div className="about-art-scene">
                <p className="about-art-eyebrow">Concept / 01</p>
                <p className="about-art-title">
                  Ideas into
                  <br />
                  impactful
                  <br />
                  <span>interfaces.</span>
                </p>
                <div className="about-art-orb"></div>
                <div className="about-art-orbit"></div>
                <span className="about-art-star">✳</span>
              </div>
              <div className="about-art-footer">
                <span>Design</span>
                <span>Develop</span>
                <span>Refine</span>
              </div>
            </div>
            <span className="about-art-chip about-art-chip-react">React</span>
            <span className="about-art-chip about-art-chip-gsap">GSAP</span>
          </div>

          <div className="home-about-copy">
            <div className="home-about-story">
              <p className="home-about-lead text-size-large">
                I&apos;m <span>Manik Prajapati</span>, a passionate Frontend
                Developer and Web Designer with a strong interest in creating
                visually appealing, interactive, and user-friendly websites.
              </p>
              <p className="text-size-regular">
                I started my freelancing journey in 2023, working on web
                development projects and continuously improving my skills
                through real-world experience.
              </p>
              <p className="text-size-regular">
                I enjoy transforming creative designs into functional websites
                using modern frontend technologies, smooth animations, and
                responsive layouts.
              </p>
            </div>
          </div>
        </div>

        <div className="home-about-details">
          <article className="home-about-detail">
            <header className="home-about-detail-heading">
              <span>01</span>
              <p className="home-about-label text-size-small text-weight-semibold">
                Education
              </p>
            </header>
            <div className="home-about-education">
              <p className="home-about-year">2025</p>
              <p className="text-size-regular">
                Bachelor of Computer Applications (BCA)
                <span>Maa Shakumbhari University</span>
              </p>
              <p className="home-about-year">2026</p>
              <p className="text-size-regular">
                Master of Computer Applications (MCA)
                <span>Dr. A.P.J. Abdul Kalam Technical University</span>
              </p>
            </div>
          </article>
          <article className="home-about-detail">
            <header className="home-about-detail-heading">
              <span>02</span>
              <p className="home-about-label text-size-small text-weight-semibold">
                My Focus
              </p>
            </header>
            <p className="text-size-regular">
              I&apos;m always excited to learn new technologies, explore
              creative ideas, and build digital experiences that make an impact.
            </p>
          </article>
        </div>
      </section>
      <SkillsSection />
      <section
        className="page-view freelance-section"
        aria-labelledby="freelance-title"
      >
        <header className="freelance-heading">
          <p className="page-eyebrow text-size-small text-weight-semibold">
            Experience
          </p>
          <div className="freelance-heading-main">
            <h2 id="freelance-title" className="heading-style-h2">
              Freelance Frontend Developer
            </h2>
            <span className="freelance-period text-size-small text-weight-semibold">
              2023 - Present
            </span>
          </div>
        </header>

        <div className="freelance-services">
          <header className="freelance-services-heading">
            <p className="freelance-label text-size-small text-weight-semibold">
              What I Do
            </p>
            <p className="freelance-services-count text-size-small">01—07</p>
          </header>

          <div className="freelance-service-grid">
            <article className="freelance-service">
              <span>01</span>
              <p>Responsive websites for every screen size</p>
            </article>
            <article className="freelance-service">
              <span>02</span>
              <p>Figma designs converted into functional pages</p>
            </article>
            <article className="freelance-service">
              <span>03</span>
              <p>Interactive animations built with GSAP</p>
            </article>
            <article className="freelance-service">
              <span>04</span>
              <p>Smooth scrolling and seamless page transitions</p>
            </article>
            <article className="freelance-service">
              <span>05</span>
              <p>Dynamic interfaces developed with React.js</p>
            </article>
            <article className="freelance-service">
              <span>06</span>
              <p>Engaging sliders and interactive components</p>
            </article>
            <article className="freelance-service">
              <span>07</span>
              <p>Clean code, strong performance, and great UX</p>
            </article>
          </div>
        </div>

        <article className="freelance-approach">
          <p className="freelance-label text-size-small text-weight-semibold">
            My Approach
          </p>
          <p className="text-size-medium">
            Every website should be visually engaging, easy to use, responsive,
            and technically well-structured.
          </p>
        </article>
      </section>

      <section
        className="page-view creative-process-section"
        aria-labelledby="process-title"
      >
        <header className="creative-process-heading">
          <p className="page-eyebrow text-size-small text-weight-semibold">
            Process
          </p>
          <h2 id="process-title" className="heading-style-h2">
            My Creative Process
          </h2>
          <p className="page-intro text-size-regular">
            A step-by-step look at how I take ideas from concept to launch.
          </p>
        </header>

        <div className="creative-process-list">
          <article className="creative-process-step">
            <h3 className="heading-style-h4">Understand</h3>
            <p className="text-size-regular">
              Understanding project goals, requirements, and the overall vision.
            </p>
          </article>
          <article className="creative-process-step">
            <h3 className="heading-style-h4">Design</h3>
            <p className="text-size-regular">
              Planning layouts, visual elements, and user experience.
            </p>
          </article>
          <article className="creative-process-step">
            <h3 className="heading-style-h4">Develop</h3>
            <p className="text-size-regular">
              Turning designs into responsive and interactive websites.
            </p>
          </article>
          <article className="creative-process-step">
            <h3 className="heading-style-h4">Polish &amp; Deliver</h3>
            <p className="text-size-regular">
              Improving animations, responsiveness, and overall performance.
            </p>
          </article>
        </div>
      </section>
    </>
  );
};

export default Home;
