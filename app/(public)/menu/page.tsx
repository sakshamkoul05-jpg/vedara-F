import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Café The Perch — Menu | The Vedara Retreat",
  description:
    "Scan-and-view menu for Café The Perch, Ghiyagi (Jibhi), Himachal Pradesh — The Vedara Himalayan Boutique Retreat.",
};

export default function MenuPage() {
  return (
    <main
      style={{
        backgroundColor: "#FFFBEB",
        color: "#14532d",
        minHeight: "100vh",
        padding: "24px 16px 40px",
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      <div style={{ maxWidth: "820px", margin: "0 auto" }}>
        <header style={{ textAlign: "center", marginBottom: "20px" }}>
          <h1 style={{ fontSize: "28px", margin: "0 0 6px", letterSpacing: "0.02em" }}>
            Café The Perch
          </h1>
          <p style={{ margin: 0, fontSize: "15px", opacity: 0.85 }}>
            Ghiyagi (Jibhi) · The Vedara
          </p>
        </header>

        <a href="/cafe-menu-1.jpg" style={{ display: "block", marginBottom: "20px" }}>
          <img
            src="/cafe-menu-1.jpg"
            alt="Café The Perch menu — page 1: Breakfast, Beverages, Anytime Bites and Kids Special"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              borderRadius: "8px",
              boxShadow: "0 2px 12px rgba(20, 83, 45, 0.18)",
            }}
          />
        </a>

        <a href="/cafe-menu-2.jpg" style={{ display: "block", marginBottom: "24px" }}>
          <img
            src="/cafe-menu-2.jpg"
            alt="Café The Perch menu — page 2: Lunch and Dinner"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              borderRadius: "8px",
              boxShadow: "0 2px 12px rgba(20, 83, 45, 0.18)",
            }}
          />
        </a>

        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <a
            href="/cafe-menu.pdf"
            style={{
              display: "inline-block",
              backgroundColor: "#14532d",
              color: "#FFFBEB",
              padding: "12px 22px",
              borderRadius: "999px",
              textDecoration: "none",
              fontSize: "15px",
            }}
          >
            Download / Open Original Menu PDF
          </a>
        </div>

        <footer style={{ textAlign: "center", fontSize: "13px", opacity: 0.8 }}>
          All prices are in INR and inclusive of GST.
        </footer>
      </div>
    </main>
  );
}
