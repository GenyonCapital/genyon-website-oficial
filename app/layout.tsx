import './globals.css';
import type { ReactNode } from 'react';
export const metadata = {
  title: 'GENYON — Organic Algorithm',
  description: 'GLP‑1 natural. Day & Night system: SlimPro + ResetPro.'
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}