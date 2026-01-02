import { useEffect, useState } from "react";

function Skills() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const skills = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "100px 20px",
        background: "linear-gradient(135deg, #020617, #0f172a)",
        color: "#e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          width: "100%",
          textAlign: "center",
        }}
      >
        {/* Title */}
        <h2
          style={{
            fontSize: "42px",
            fontWeight: "600",
            marginBottom: "50px",
            color: "#ffffff",
            letterSpacing: "1px",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease",
          }}
        >
          Skills
        </h2>

        {/* Skills Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "25px",
          }}
        >
          {skills.map((skill, index) => (
            <div
              key={index}
              style={{
                padding: "22px",
                background: "rgba(255, 255, 255, 0.06)",
                borderRadius: "14px",
                backdropFilter: "blur(12px)",
                textAlign: "center",
                opacity: visible ? 1 : 0,
                transform: visible
                  ? "translateY(0)"
                  : "translateY(30px)",
                transition: `all 0.6s ease ${index * 0.15}s`,
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.background =
                  "rgba(255, 255, 255, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.background =
                  "rgba(255, 255, 255, 0.06)";
              }}
            >
              <p
                style={{
                  fontSize: "18px",
                  fontWeight: "500",
                  color: "#cbd5f5",
                  letterSpacing: "0.5px",
                }}
              >
                {skill}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
