import { useEffect, useState } from "react";

function Contact() {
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
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s ease",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            fontWeight: "600",
            marginBottom: "20px",
            color: "#ffffff",
            letterSpacing: "1px",
          }}
        >
          Contact
        </h2>

        <p
          style={{
            fontSize: "18px",
            marginBottom: "50px",
            color: "#cbd5f5",
          }}
        >
          Feel free to reach out for collaborations or opportunities
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "25px",
          }}
        >
          {/* Email Card */}
          <div
            style={{
              padding: "25px",
              background: "rgba(255,255,255,0.06)",
              borderRadius: "14px",
              backdropFilter: "blur(12px)",
              transition: "transform 0.3s ease, background 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.background =
                "rgba(255,255,255,0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background =
                "rgba(255,255,255,0.06)";
            }}
          >
            <h3 style={{ color: "#ffffff", marginBottom: "10px" }}>
              Email
            </h3>
            <a
              href="mailto:harinakshih424@gmail.com"
              style={{
                color: "#cbd5f5",
                textDecoration: "none",
                fontSize: "16px",
              }}
            >
              harinakshih424@gmail.com
            </a>
          </div>

          {/* Phone Card */}
          <div
            style={{
              padding: "25px",
              background: "rgba(255,255,255,0.06)",
              borderRadius: "14px",
              backdropFilter: "blur(12px)",
              transition: "transform 0.3s ease, background 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.background =
                "rgba(255,255,255,0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background =
                "rgba(255,255,255,0.06)";
            }}
          >
            <h3 style={{ color: "#ffffff", marginBottom: "10px" }}>
              Phone
            </h3>
            <p style={{ color: "#cbd5f5", fontSize: "16px" }}>
              +91 XXXXXXXXXX
            </p>
          </div>

          {/* Location Card */}
          <div
            style={{
              padding: "25px",
              background: "rgba(255,255,255,0.06)",
              borderRadius: "14px",
              backdropFilter: "blur(12px)",
              transition: "transform 0.3s ease, background 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.background =
                "rgba(255,255,255,0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background =
                "rgba(255,255,255,0.06)";
            }}
          >
            <h3 style={{ color: "#ffffff", marginBottom: "10px" }}>
              Location
            </h3>
            <p style={{ color: "#cbd5f5", fontSize: "16px" }}>
              India
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
