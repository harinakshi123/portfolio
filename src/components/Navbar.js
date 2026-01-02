import { useEffect, useState } from "react";

function Navbar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const menuItems = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 1000,
        background: "rgba(2, 6, 23, 0.85)",
        backdropFilter: "blur(10px)",
        padding: "15px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        transition: "all 0.8s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-20px)",
      }}
    >
      <h2
        style={{
          color: "#ffffff",
          fontSize: "22px",
          fontWeight: "600",
          letterSpacing: "1px",
        }}
      >
        My Portfolio
      </h2>

      <ul
        style={{
          display: "flex",
          listStyle: "none",
          gap: "30px",
          margin: 0,
          padding: 0,
        }}
      >
        {menuItems.map((item, index) => (
          <li
            key={index}
            style={{
              color: "#cbd5f5",
              fontSize: "15px",
              fontWeight: "500",
              cursor: "pointer",
              position: "relative",
              transition: "color 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "#ffffff")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "#cbd5f5")
            }
          >
            {item}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
