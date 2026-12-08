import React from "react";

export const metadata = {
  title: "VeriPulse — x402 Pay-Per-Request Gateway",
  description: "Standalone Next.js x402 pay-per-request gateway for Stellar USDC micro-payments.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, -apple-system, sans-serif", margin: 0, backgroundColor: "#0f172a", color: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <header style={{ borderBottom: "1px solid #1e293b", backgroundColor: "#0b1120" }}>
          <nav style={{ maxWidth: "760px", margin: "0 auto", padding: "1rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <a href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none", color: "#f8fafc", fontWeight: 700, fontSize: "1.1rem" }}>
              <span style={{ color: "#38bdf8" }}>⚡</span>
              <span>VeriPulse</span>
            </a>
            <div style={{ display: "flex", gap: "1.25rem", fontSize: "0.9rem" }}>
              <a href="#endpoints" style={{ color: "#94a3b8", textDecoration: "none" }}>Endpoints</a>
              <a href="#quickstart" style={{ color: "#94a3b8", textDecoration: "none" }}>Quickstart</a>
              <a href="https://github.com/mondaymose/veripulse-x402" target="_blank" rel="noopener noreferrer" style={{ color: "#94a3b8", textDecoration: "none" }}>GitHub</a>
            </div>
          </nav>
        </header>
        <div style={{ flex: 1, padding: "2rem 1.5rem" }}>
          {children}
        </div>
        <footer style={{ borderTop: "1px solid #1e293b", padding: "1.25rem 1.5rem", textAlign: "center", fontSize: "0.85rem", color: "#94a3b8" }}>
          VeriPulse · x402 Pay-Per-Request Gateway on Stellar · Apache-2.0 License
        </footer>
      </body>
    </html>
  );
}
