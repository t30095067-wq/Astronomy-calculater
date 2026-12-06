import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PhysicsCalc — Advanced Physics Calculator',
  description:
    'Solve physics problems step by step: linear motion, projectiles, forces, energy, momentum, circuits, waves, thermodynamics, optics, modern physics and more — with unit conversions for high school and university students.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
