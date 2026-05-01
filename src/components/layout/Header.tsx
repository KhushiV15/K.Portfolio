
import Link from "next/link";
import { Mail } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-4 left-0 w-full z-50">

      {/* SAME CONTAINER AS HERO */}
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12">
        {/* Logo (Aligned with Hero Text) */}
        <Link
          href="/"
          className="font-heading font-bold text-2xl tracking-tight"
        >
          KV.
        </Link>

      </div>

    </header >
  );
}