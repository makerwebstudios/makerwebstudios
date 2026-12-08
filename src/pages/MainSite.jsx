import { useEffect } from "react";
import OnePage from "./OnePage";
import CookieBanner from "../components/CookieBanner";

// Homepage is the one-screen page (2026-12-08); the long "Operator's Studio" Home.jsx is retired, kept in git.
// Keep the CookieBanner (consent + RB2B/analytics) and light theme; skip the old Layout
// chrome so nothing else on the site changes.
const MainSite = () => {
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "light");
  }, []);
  return (
    <>
      <OnePage />
      <CookieBanner />
    </>
  );
};

export default MainSite;
