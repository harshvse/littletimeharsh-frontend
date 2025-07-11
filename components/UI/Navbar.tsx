import NavHeader from "./NavHeader";

interface NavbarProps {
  className?: string;
}

export default function NavBar({ className = "" }: NavbarProps) {
  return (
        <nav className="flex h-[5vh] items-center justify-between p-2 uppercase">
            <div className="flex gap-1">
                <NavHeader href="/">[B] Blog</NavHeader>
                <NavHeader href="/github">[G] Github</NavHeader>
                <NavHeader href="/linkedin">[L] Linkedin</NavHeader>
                <NavHeader href="/youtube">[Y] Youtube</NavHeader>
            </div>
            <div>
                <NavHeader href="/">[C] Console</NavHeader>
            </div>
        </nav>
     );
}