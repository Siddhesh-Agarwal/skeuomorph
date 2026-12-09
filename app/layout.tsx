import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import Script from "next/script";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Skeuomorph",
  description: "shadcn/ui components reskinned in metal, leather and glass.",
};

// Runs before paint so a stored material/theme never flashes the defaults.
const bootstrap = `
(function () {
  try {
    var root = document.documentElement;
    var material = localStorage.getItem("skeuomorph:material");
    if (material) root.setAttribute("data-material", material);
    var theme = localStorage.getItem("skeuomorph:theme");
    if (!theme) {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  } catch (error) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-material="metal"
      className={cn("font-sans", geist.variable)}
    >
      <head>
        <Script id="theme-bootstrap" strategy="beforeInteractive">
          {bootstrap}
        </Script>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
