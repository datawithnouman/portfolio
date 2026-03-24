import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nouman Kabir Khan — Data Analytics & Business Intelligence",
  description:
    "CIS Student at Georgia State University. Turning raw data into business decisions. Seeking Summer/Fall 2026 internships in Data Analytics & Business Intelligence.",
  keywords: ["data analytics", "business intelligence", "Georgia State University", "CIS", "Power BI", "Python", "SQL"],
  openGraph: {
    title: "Nouman Kabir Khan — Data Analytics",
    description: "Turning data into decisions. GSU CIS Student.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
