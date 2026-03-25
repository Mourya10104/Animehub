'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="text-3xl font-extrabold tracking-tighter">
          ANIME<span className="text-accent">HUB</span>
        </Link>
        <ul className="hidden md:flex space-x-10 font-medium">
          <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
          <li><Link href="/browse" className="hover:text-accent transition-colors">Browse</Link></li>
          <li><Link href="/trending" className="hover:text-accent transition-colors">Trending</Link></li>
          <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
        </ul>
        <Link href="/login" className="bg-accent hover:bg-opacity-80 px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105">
          Login
        </Link>
      </div>
    </nav>
  );
}
