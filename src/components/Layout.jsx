import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Preloader from "./Preloader.jsx";
import FloatingActions from "./FloatingActions.jsx";
import { ScrollProgress } from "./ScrollUI.jsx";
import { useReveal, usePointerEffects, useScrollOnNavigate } from "../hooks/useSiteEffects.js";

export default function Layout() {
  const { pathname } = useLocation();
  useScrollOnNavigate();
  useReveal();
  usePointerEffects();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Preloader />
      <ScrollProgress />
      <div className="cursor-glow" />
      <Header />
      <main id="main" className="page-fade" key={pathname}><Outlet /></main>
      <Footer />
      <FloatingActions />
    </>
  );
}
