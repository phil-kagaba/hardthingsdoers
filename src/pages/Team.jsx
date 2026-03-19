import { useEffect } from "react";

export default function Team() {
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

  const teamMembers = [
    { name: "Muyango Noah", role: "Group Leader", img: "/photo4.png" },
    { name: "Patience Mutabazi", role: "Editor", img: "/patience.jpeg" },
    { name: "Philbert iradukunda", role: "Time Keeper", img: "/Screenshot.png" },
    { name: "Ngoga Hirwa Pierro", role: "Vice Chief", img: "/photo2.jpeg" },
    { name: "Promis Ihirwe Shema", role: "Secretary", img: "/promis.jpeg" },
  ];

  return (
    <div className="page team-page fade-in slow">
      <h1 className="fade-in slow">Our Team</h1>

      <div className="grid">
        {teamMembers.map((member, index) => (
          <div className="card fade-in slow" key={index}>
            <img src={member.img} alt={member.name} />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}