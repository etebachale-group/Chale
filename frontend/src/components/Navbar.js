import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <header className="border-b border-neutral-800 sticky top-0 z-40 backdrop-blur bg-neutral-950/70">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-2">
          <Image src="/img/logo.png" alt="Chalé" width={32} height={32} />
          <Link href="/" className="font-extrabold">Chalé</Link>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/live">Live</Link>
          <Link href="/upload">Subir</Link>
          <Link href="/auth">Entrar</Link>
        </nav>
      </div>
    </header>
  );
}
