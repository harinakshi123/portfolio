import { useEffect, useState } from "react";

function Projects() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const projects = [
    {
      title: "Portfolio Website",
      description: "Personal portfolio built using React and modern UI design.",
    },
    {
      title: "React Mini Apps",
      description:
        "Collection of reusable React components and small applications.",
    },
  ];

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
          maxWidth: "1000px",
          width: "100%",
          textAlign: "center",
          transition: "all 0.8s ease",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            fontWeight: "600",
            marginBottom: "50px",
            color: "#ffffff",
            letterSpacing: "1px",
          }}
        >
          Projects
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "30px",
          }}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              style={{
                padding: "30px",
                background: "rgba(255, 255, 255, 0.05)",
                borderRadius: "14px",
                backdropFilter: "blur(12px)",
                textAlign: "left",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 20px 40px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: "600",
                  marginBottom: "10px",
                  color: "#ffffff",
                }}
              >
                {project.title}
              </h3>

              <p
                style={{
                  fontSize: "15px",
                  lineHeight: "1.6",
                  color: "#cbd5f5",
                }}
              >
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
