import NavBar from "../components/Navbar";
import Footer from "../components/Footer";
import HomePage from "../components/HomePage";

export default function Home() {
  return (
    <div className="h-[90vh] mx-20 my-1">
      <header>
        <NavBar />
      </header>
      <main>
        <HomePage className="" />
      </main>
      <footer className="w-full bottom-0 left-0 right-0 max-h-10vh">
        <Footer />
      </footer>
    </div>
  );
}
