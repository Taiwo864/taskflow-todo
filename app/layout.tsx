import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Taskflow — Beautiful Todo App",
  description:
    "A production-quality todo application with glassmorphism design, dark/light mode, and smooth animations.",
  keywords: ["todo", "task manager", "productivity", "taskflow"],
  authors: [{ name: "Taskflow" }],
  openGraph: {
    title: "Taskflow — Beautiful Todo App",
    description: "Stay organised, get things done.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {/*
         * ThemeProvider is used directly in the Server Component layout (not
         * wrapped in a "use client" file) so that next-themes can inject its
         * theme-detection script as a proper Server Component script — avoiding
         * the React 19 "script tag in client component" warning.
         */}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <Toaster
            position="top-right"
            richColors
            closeButton
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
