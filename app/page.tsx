import NavBar from "../components/Navbar";
import HomePage from "../components/HomePage";

export default function Home() {
  return (
    <div className="h-screen mx-20 my-1">
      <NavBar />
      <main>
        <HomePage />
      </main>
      <footer className="">Footer - TODO</footer>
    </div>
  );
}
