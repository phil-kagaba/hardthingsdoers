import { useEffect } from "react";

export default function Contact() {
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

  const contacts = [
    { name: "Ngoga Hirwa Pierrot", email: "Pierrotngoga23@gmail.com", phone: "+250 789837639" },
    { name: "Philbert iradukunda", email: "Philbertiradukunda03@gmail.com", phone: "+250 798645511" },
    { name: "Promis Ihirwe Shema", email: "Promisihirwe@gmail.com", phone: "+250 798432721" },
    { name: "Muyango Noah", email: "muyangonnoah@gmail.com", phone: "+250 796873456" },
    { name: "Patience Mutabazi", email: "patiencemutbazi3@gmail.com", phone: "+250 791385000" },
  ];

  return (
    <div className="page contact-page fade-in slow">
      <h1 className="fade-in slow">Contact Us</h1>
      <div className="contact-list">
        {contacts.map((contact, index) => (
          <div className="contact-item fade-in slow" key={index}>
            <p className="contact-name">{contact.name}</p>
            <p className="contact-email">Email: {contact.email}</p>
            <p className="contact-phone">Phone: {contact.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}