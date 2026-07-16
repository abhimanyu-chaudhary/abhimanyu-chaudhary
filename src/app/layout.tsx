import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import InteractiveBackground from "@/components/InteractiveBackground";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Abhimanyu Chaudhary | Web Developer & Computer Science Graduate",
  description:
    "Interactive 3D Portfolio of Abhimanyu Chaudhary. Explore web development projects, custom software engineering skills, and retro CLI terminal commands.",
  keywords: [
    "Abhimanyu Chaudhary",
    "Computer Science Graduate",
    "Web Developer",
    "Portfolio",
    "Next.js",
    "Three.js",
    "React Developer",
    "Software Engineer Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-grid-pattern antialiased">
        <Script id="disable-right-click" strategy="afterInteractive">
          {`
            document.addEventListener('contextmenu', function(e) {
              e.preventDefault();
              window.dispatchEvent(new CustomEvent('contextmenu-blocked'));
            });
          `}
        </Script>
        <CustomCursor />
        <InteractiveBackground />
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
