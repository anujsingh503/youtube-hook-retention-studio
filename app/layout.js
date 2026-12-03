import Footer from "@/components/Footer";

export const metadata = {
  title: "Hook & Retention Studio | YouTube Growth SaaS",
  description: "Analyze YouTube hooks, retention risks, CTR titles, and Shorts clips in seconds.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: "#fafafa", color: "#111", fontFamily: "system-ui, -apple-system, sans-serif" }}>
        {children}
        <Footer />
      </body>
    </html>
  );
}