import { useEffect, useState } from "react";

function About() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "100px 20px",
        background: "linear-gradient(135deg, #0b132b, #1c2541)",
        color: "#f1f5f9",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          textAlign: "center",
          transition: "all 0.9s ease",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(35px)",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            fontWeight: "600",
            marginBottom: "24px",
            color: "#ffffff",
            letterSpacing: "1px",
          }}
        >
          About Me
        </h2>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.9",
            color: "#c7d2fe",
          }}
        >
          I am a dedicated Frontend Developer specializing in building
          responsive, accessible, and high-performance web applications using
          React. I focus on clean architecture, reusable components, and
          professional UI/UX design.
        </p>
      </div>
    </section>
  );
}

export default About;
