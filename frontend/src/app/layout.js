import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = { title: 'Chalé', description: 'Streaming platform MVP' };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main className="container py-4">{children}</main>
      </body>
    </html>
  );
}
