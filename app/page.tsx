import NavHeader from "@/components/UI/NavHeader";
import Image from "next/image";
import NavBar from '../components/UI/Navbar';

export default function Home() {
  return (
    <div className="h-screen mx-20">
      <NavBar/>
      <main>
        <div className="grid grid-cols-4 grid-rows-2 my-5">
          <div className="col-span-4 text-9xl">
            Blog
          </div>
          <div className="col-span-1">
            Contents
          </div>
          <div className="col-span-3">
            Table
          </div>
        </div>
      </main>
      <footer className="">
        Footer - TODO
      </footer>
    </div>
  );
}
