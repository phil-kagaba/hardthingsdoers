import { useEffect } from "react";

const challenges = [
  {
    title: "Challenge 1 – We Are Hard Thing Doers",
    desc: "We Are Problem Solvers",
    video: "https://www.youtube.com/embed/A2NX-bhPjfY",
  },
  {
    title: "Challenge 2 – Xhosa community from south Africa",
    desc: "Xhosa community from south Africa",
    video: "https://www.youtube.com/embed/TD1R_4T6Lsg",
  },
  {
    title: "Challenge 3 – HELP Lab Idea",
    desc: "HELP Lab Idea",
    video: "https://www.youtube.com/embed/DA0A5naUg-0",
  },
  {
    title: "Challenge 4 – Hunt for Treasure",
    desc: "Hunt for Treasure",
    video: "https://www.youtube.com/embed/xSwckf3zBlE",
  },
  {
    title: "Challenge 5 – Launch Our Mission",
    desc: "Launch Our Mission",
    video: "https://www.youtube.com/embed/gSdTytWJHkc",
  },
];


export default function Challenges() {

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
    <div className="page challenges-page fade-in slow">

      <h1 className="fade-in slow">E-Lab Challenges</h1>

      <p className="challenge-intro fade-in slow">
        Explore our journey through each stage of innovation. Watch how we moved
        from research to building real solutions.
      </p>

      <div className="challenge-list">
        {challenges.map((item, index) => (
          <div className="challenge-row fade-in slow" key={index}>
            
            <div className="video-box">
              <iframe
                src={item.video}
                title={item.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <div className="challenge-info">
              <h2>{item.title}</h2>
              <p>
                In this stage, we focused on <strong>{item.desc}</strong>. 
                We explored ideas, collaborated as a team, and developed 
                practical solutions to address real-world challenges.
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}