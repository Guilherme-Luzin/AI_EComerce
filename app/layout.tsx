import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nova Era Store",
  description: "Landing page inicial para um e-commerce moderno e multiloja.",
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
