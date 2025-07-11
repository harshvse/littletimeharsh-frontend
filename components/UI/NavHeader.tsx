import Link from "next/link";
import { ReactNode } from "react";

interface NavHeaderProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export default function NavHeader({
  href,
  children,
  className = "",
}: NavHeaderProps) {
  return (
    <Link
      href={href}
      className={`bg-accent text-primary text-xs/4 font-semibold flex justify-center items-center p-1 hover:bg-secondary ${className}`}
    >
      {children}
    </Link>
  );
}
