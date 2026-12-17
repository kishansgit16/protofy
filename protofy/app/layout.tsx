import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Protofy — 3D Workspace", description: "Prompt to prototype. A browser-based 3D workspace." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}