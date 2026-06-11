import React from "react";
import "./globals.css";

export const metadata = {
  title: "Sandip Bhattacharya | Full Stack Developer Portfolio",
  description:
    "Full Stack Developer portfolio — React, Next.js, Node.js, REST APIs, databases, and modern web applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
