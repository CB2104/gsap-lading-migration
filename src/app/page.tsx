import About from "./components/About";
import Art from "./components/Art";
import Cocktail from "./components/Cocktail";
import { Contact } from "./components/Contact";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Navbar from "./components/Navbar";

export default function NamePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Cocktail />
      <About />
      <Art />
      <Menu/>
      <Contact/>
    </main>
  );
}
