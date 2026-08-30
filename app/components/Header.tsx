import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="w-full py-4 px-6 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Zano Technologies Logo"
            width={180}
            height={50}
            className="h-10 w-auto"
            priority
          />
        </Link>
        <nav className="flex gap-6" aria-label="Primary">
          <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
            Home
          </Link>
          <Link href="/careers" className="text-foreground hover:text-primary transition-colors font-medium">
            Careers
          </Link>
        </nav>
      </div>
    </header>
  );
}
