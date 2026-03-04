import type { Metadata } from "next";
import "./globals.css";
import { Menubar } from "./Menubar";

export const metadata: Metadata = {
  title: "Electron Dark Mode Demo",
  description: "Demo app for dark mode implementation",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body className="antialiased">
        <Menubar />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
