"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function FloatingButton() {
  return (
    <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="fixed bottom-6 right-6">
      <Link href="/upload" className="bg-brand hover:bg-brand-dark text-white px-4 py-3 rounded-full shadow-lg">Subir</Link>
    </motion.div>
  );
}
