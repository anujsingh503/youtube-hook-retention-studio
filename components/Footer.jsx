import Link from "next/link";

const linkStyle = {
  color: "#1e1b4b",
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: "700",
  padding: "6px 10px",
  borderRadius: "6px",
  backgroundColor: "#ffffff",
  border: "1px solid #c7d2fe",
};

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "64px",
        borderTop: "2px solid #c7d2fe",
        backgroundColor: "#e0e7ff",
        color: "#1f2937",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "32px 20px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        <div>
          <div style={{ fontWeight: "700", fontSize: "16px", color: "#111827" }}>
            YouTube Hook &amp; Retention Studio
          </div>
          <div style={{ fontSize: "12px", color: "#4b5563", marginTop: "4px", fontWeight: "500" }}>
            © {new Date().getFullYear()} YouTube Hook &amp; Retention Studio. All rights reserved.
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            columnGap: "16px",
            rowGap: "10px",
          }}
        >
          <Link href="/pricing" style={linkStyle}>
            Pricing
          </Link>
          <Link href="/privacy-policy" style={linkStyle}>
            Privacy Policy
          </Link>
          <Link href="/terms" style={linkStyle}>
            Terms &amp; Conditions
          </Link>
          <Link href="/refund-policy" style={linkStyle}>
            Refund &amp; Cancellation
          </Link>
          <Link href="/contact" style={linkStyle}>
            Contact Us
          </Link>
        </nav>
      </div>
    </footer>
  );
}