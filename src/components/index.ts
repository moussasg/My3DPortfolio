// The 3D canvases are not exported here on purpose: each section loads its own scene lazily,
// so three.js stays out of the first download and the hero text appears straight away.
import Hero from "./sections/Hero";
import Navbar from "./layout/Navbar";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Works from "./sections/Works";
import Contact from "./sections/Contact";

export { Hero, Navbar, About, Experience, Works, Contact };
