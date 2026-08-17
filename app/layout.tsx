import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdulaziz | Full-Stack Developer",
  description: "Full-stack developer, cyber enthusiast, and lifelong learner.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-['Ubuntu',sans-serif]">
        {children}
      </body>
    </html>
  );
}