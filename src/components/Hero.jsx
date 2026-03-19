import { useEffect } from "react";

export default function Hero() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero fade-in slow">
  <div className="hero-content">
    <p className="status">Currently available worldwide</p>

    <h1>
      Creative Visual <br /> Think Tank
    </h1>

    <p>
      Showcasing our E-Lab journey, innovation, and digital solutions.
    </p>

    <button
  className="primary"
  onClick={() => {
    const section = document.getElementById("explore");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }}
>
  What We Explore
</button>
  </div>
</section>

      {/* SECTION 1 — WHAT WE DO */}
      <section className="section fade-in" id="explore">
        <h2 className="fade-in" href="#explore">What We Explore</h2>
        <div className="grid">
          <div className="card fade-in delay-1">
            <img src="/images/problemsolving.png" alt="Problem Solving" />
            <h3>Problem Solving</h3>
            <p>
              Identifying real-world challenges and designing practical solutions that
              create meaningful impact in communities.
            </p>
          </div>

          <div className="card fade-in delay-2">
            <img src="/images/socialimpact.png" alt="Social Impact" />
            <h3>Social Impact</h3>
            <p>
              Creating solutions that address community needs, especially in
              low-resource environments.
            </p>
          </div>

          <div className="card fade-in delay-3">
            <img src="/images/interprenue.jpg" alt="Entrepreneurship" />
            <h3>Entrepreneurship</h3>
            <p>
              Turning ideas into viable projects and learning how innovation can become
              sustainable ventures.
            </p>
          </div>

          <div className="card fade-in delay-4">
            <img src="/images/dataresearch.png" alt="Data & Research" />
            <h3>Data & Research</h3>
            <p>
              Using research and data-driven insights to guide decisions and improve
              solutions.
            </p>
          </div>

          <div className="card fade-in delay-1">
            <img src="/images/digitalinnovation.jpg" alt="Digital Innovation" />
            <h3>Digital Innovation</h3>
            <p>
              Experimenting with emerging technologies to create meaningful
              digital experiences.
            </p>
          </div>

          <div className="card fade-in delay-2">
            <img src="/images/createcollaboration.jfif" alt="Creative Collaboration" />
            <h3>Creative Collaboration</h3>
            <p>
              Working as a multidisciplinary team to transform ideas into
              practical outcomes.
            </p>
          </div>

          <div className="card fade-in delay-3">
            <img src="/images/systemthinking.png" alt="Systems Thinking" />
            <h3>Systems Thinking</h3>
            <p>
              Understanding how different parts of a system connect and influence each
              other to design better, long-term solutions.
            </p>
          </div>

          <div className="card fade-in delay-4">
            <img src="/images/digitaltransformation.webp" alt="Digital Transformation" />
            <h3>Digital Transformation</h3>
            <p>
              Exploring how technology can improve education, businesses, and everyday
              life through digital tools.
            </p>
          </div>

          <div className="card fade-in delay-1">
            <img src="/images/suistainable.jfif" alt="Sustainability" />
            <h3>Sustainability</h3>
            <p>
              Designing solutions that are environmentally responsible and sustainable
              for the future.
            </p>
          </div>

          <div className="card fade-in delay-2">
            <img src="/images/leadership.jfif" alt="Leadership" />
            <h3>Leadership</h3>
            <p>
              Building leadership skills through teamwork, communication, and shared
              decision-making.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2 — OUR PROCESS */}
      <section className="section dark fade-in">
  <h2 className="fade-in">Our Working Process</h2>

  <p className="process-intro fade-in slow">
    Our work follows a structured but flexible process that allows us to deeply
    understand problems, explore innovative ideas, and build impactful solutions.
    Each stage helps us move from understanding challenges to creating real-world results.
  </p>

  <div className="timeline">

    <div className="step fade-in slow">
      <h3>Research & Observation</h3>
      <p>
        We begin by studying real-world problems through observation, interviews,
        and data collection. This helps us understand the needs of users,
        especially in underserved communities such as rural schools.
      </p>
      <ul>
        <li>User research and field observation</li>
        <li>Identifying key challenges</li>
        <li>Collecting data and insights</li>
      </ul>
    </div>

    <div className="step fade-in slow">
      <h3>Idea Development</h3>
      <p>
        Based on our research, we brainstorm and generate ideas. We focus on
        solutions that are practical, innovative, and impactful.
      </p>
      <ul>
        <li>Brainstorming sessions</li>
        <li>Evaluating multiple solutions</li>
        <li>Selecting the most effective idea</li>
      </ul>
    </div>

 
  </div>
</section>

      {/* SECTION 3 — IMPACT */}
      <section className="section fade-in">
  <h2 className="fade-in">Impact & Learning</h2>

  <p className="impact-intro fade-in slow">
    Through our journey in the E-Lab, we have not only built solutions but also
    developed a deeper understanding of innovation, collaboration, and real-world
    problem solving. Our experience has helped us grow both technically and
    personally while creating meaningful impact.
  </p>

  <div className="impact-grid">

    

    <div className="impact-card fade-in slow">
      <h3>Creative Thinking</h3>
      <p>
        We learned how to approach problems creatively and think beyond
        traditional solutions to develop innovative ideas.
      </p>
      <ul>
        <li>Idea generation and brainstorming</li>
        <li>Design thinking approach</li>
        <li>Exploring multiple solutions</li>
      </ul>
    </div>

    <div className="impact-card fade-in slow">
      <h3>Collaboration & Leadership</h3>
      <p>
        Working as a team helped us improve communication, leadership, and our
        ability to work effectively in diverse groups.
      </p>
      <ul>
        <li>Team coordination</li>
        <li>Leadership roles and responsibilities</li>
        <li>Effective communication</li>
      </ul>
    </div>

    <div className="impact-card fade-in slow">
      <h3>Real-World Impact</h3>
      <p>
        Our projects focused on solving real challenges, especially improving
        access to education in rural areas through offline digital solutions.
      </p>
      <ul>
        <li>Offline learning platforms</li>
        <li>Community-focused solutions</li>
        <li>Addressing accessibility challenges</li>
      </ul>
    </div>

    <div className="impact-card fade-in slow">
      <h3>Critical Thinking</h3>
      <p>
        We developed the ability to analyze problems deeply and make informed,
        strategic decisions based on research and feedback.
      </p>
      <ul>
        <li>Problem analysis</li>
        <li>Decision-making skills</li>
        <li>Evaluating outcomes</li>
      </ul>
    </div>

    <div className="impact-card fade-in slow">
      <h3>Adaptability</h3>
      <p>
        We learned to adapt quickly to new challenges, feedback, and changing
        project requirements in dynamic environments.
      </p>
      <ul>
        <li>Handling uncertainty</li>
        <li>Learning from failure</li>
        <li>Continuous improvement mindset</li>
      </ul>
    </div>

  </div>
</section>
    </>
  );
}