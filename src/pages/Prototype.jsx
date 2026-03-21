import { useEffect } from "react";

export default function Prototype() {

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
    <div className="page prototype-page fade-in slow">

      <h1 className="fade-in slow">Our Prototype</h1>

      <p className="prototype-intro fade-in slow">
        Our prototype is an offline-first learning platform designed for rural
        schools. It allows students to access educational content, interact with
        learning materials, and explore digital tools without needing a constant
        internet connection.
      </p>

      {/* FEATURES */}
      <div className="prototype-features">

        <div className="feature fade-in slow">
          <h3>Offline Access</h3>
          <p>
            Students can access learning materials without internet, making
            education available anytime and anywhere.
          </p>
        </div>

        <div className="feature fade-in slow">
          <h3>Interactive Learning</h3>
          <p>
            The platform includes engaging content such as lessons, exercises,
            and visual materials to improve understanding.
          </p>
        </div>

        <div className="feature fade-in slow">
          <h3>User-Friendly Design</h3>
          <p>
            Designed with simplicity in mind so that students and teachers can
            easily navigate and use the platform.
          </p>
        </div>

      </div>

      {/* IMAGE GALLERY */}
      <h2 className="fade-in">Prototype Preview</h2>

      <div className="prototype-gallery">

        <div className="proto-card fade-in slow">
          <img src="/prototype/homepage.jpeg" alt="Prototype 1" />
          <p>Homepage interface showing available learning modules.</p>
        </div>

        <div className="proto-card fade-in slow">
          <img src="/prototype/math.jpeg" alt="Prototype 2" />
          <p>Lesson view with offline educational content.</p>
        </div>

        <div className="proto-card fade-in slow">
          <img src="/prototype/english.jpeg" alt="Prototype 3" />
          <p>Interactive exercises for students.</p>
        </div>

        <div className="proto-card fade-in slow">
          <img src="/prototype/math.jpeg" alt="Prototype 4" />
          <p>Math page.</p>
        </div>

        <div className="proto-card fade-in slow" id="check">
          <img src="/prototype/additionalpages.jpeg" alt="Prototype 5" />
          <p>others additional pages.</p>
        </div>

      </div>

    </div>
  );
}