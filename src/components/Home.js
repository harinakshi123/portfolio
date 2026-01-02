import { useEffect, useState } from "react";

function Home() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "100px 20px",
        background: "linear-gradient(135deg, #020617, #0f172a)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#e5e7eb",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "60px",
          maxWidth: "1000px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {/* Profile Image */}
        <img
          src="profile.png"
          alt="Profile"
          style={{
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "4px solid rgba(255,255,255,0.15)",
            opacity: visible ? 1 : 0,
            transform: visible
              ? "translateY(0)"
              : "translateY(30px)",
            transition: "all 0.8s ease",
          }}
        />

        {/* Text Content */}
        <div
          style={{
            textAlign: "left",
            maxWidth: "500px",
            opacity: visible ? 1 : 0,
            transform: visible
              ? "translateY(0)"
              : "translateY(30px)",
            transition: "all 0.8s ease 0.2s",
          }}
        >
          <h1
            style={{
              fontSize: "48px",
              fontWeight: "700",
              marginBottom: "15px",
              color: "#ffffff",
            }}
          >
            Hello, I'm Harinakshi 👋
          </h1>

          <p
            style={{
              fontSize: "20px",
              color: "#cbd5f5",
              lineHeight: "1.6",
            }}
          >
            Frontend Developer | React Developer
          </p>
        </div>
      </div>
    </section>
  );
}

export default Home;
