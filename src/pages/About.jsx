import { useEffect } from "react";

export default function About() {
  useEffect(() => {
    // Automatic scroll animations for all elements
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
    <div className="page about-page fade-in slow">
      <h1 className="fade-in slow">About Our Think Tank</h1>

      <div className="section fade-in slow">
        <h2>Mission Statement</h2>
        <p>
          Our think tank is dedicated to fostering creative problem-solving, digital
          innovation, and community impact. We aim to design and implement practical
          solutions that empower individuals and communities, especially in underserved
          areas. One of our key initiatives is creating an <strong>offline-first web
          platform</strong> for schools in rural areas, ensuring students can access
          quality educational resources even without reliable internet.
        </p>
      </div>

      <div className="section fade-in slow">
        <h2>Problem Statement</h2>
        <p>
          Many rural schools face limited access to educational materials due to
          unreliable internet and lack of digital tools. This creates a gap in learning
          opportunities, prevents students from keeping up with modern education trends,
          and limits the development of technical and critical thinking skills.
        </p>
      </div>

      <div className="section fade-in slow">
        <h2>Solution</h2>
        <p>
          We develop <strong>offline web applications and learning platforms</strong>
          that function without constant internet access, making education accessible
          and interactive. Through these platforms, students can engage with digital
          content, collaborate with peers, and explore STEM and creative projects.
          Our approach combines digital innovation, research-driven design, and
          community collaboration to create sustainable and practical solutions for
          rural education.
        </p>
      </div>
    </div>
  );
}