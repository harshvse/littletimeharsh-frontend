import NavHeader from "./UI/NavHeader";

interface NavbarProps {
  className?: string;
}

export default function NavBar({ className = "" }: NavbarProps) {
  return (
    <nav className="flex h-auto min-h-[5vh] items-center justify-between uppercase py-2 gap-2 flex-wrap">
      <div className="flex flex-wrap gap-1">
        <NavHeader href="/">Blog</NavHeader>
        <NavHeader href="/github">Github</NavHeader>
        <NavHeader href="/linkedin">Linkedin</NavHeader>
        <NavHeader href="/youtube">Youtube</NavHeader>
      </div>
      <div>
        <NavHeader href="/">Harsh Verma</NavHeader>
      </div>
    </nav>
  );
}
