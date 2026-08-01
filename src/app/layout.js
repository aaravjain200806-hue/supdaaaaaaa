import './globals.css';

export const metadata = {
  title: "Clash of Coders 3.0 — Hacker's Unity × JECRC Foundation",
  description:
    'A 24-hour space-themed hackathon. 22–23 August 2026. JECRC Foundation, Jaipur. ₹2,00,000 prize pool. 600+ coders. 10 tracks.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#030712] text-slate-100 font-sans">
        {children}
      </body>
    </html>
  );
}
